import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { logAccountApproval } from "@/lib/google-sheets";

// GET /api/admin/users — list all users with approval status
export async function GET() {
  try {
    const users = await db.user.findMany({
      select: { id: true, name: true, email: true, plan: true, selectedPlan: true, isApproved: true, createdAt: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(users);
  } catch (error) {
    console.error("Admin users error:", error);
    return NextResponse.json({ error: "حدث خطأ" }, { status: 400 });
  }
}

// POST /api/admin/users — approve a user
export async function POST(request: NextRequest) {
  try {
    const { userId, plan } = await request.json();
    if (!userId) return NextResponse.json({ error: "معرف المستخدم مطلوب" }, { status: 400 });

    const updateData: Record<string, unknown> = { isApproved: true };
    if (plan) updateData.plan = plan;

    const user = await db.user.update({
      where: { id: userId },
      data: updateData,
      select: { id: true, name: true, email: true, plan: true, selectedPlan: true, isApproved: true },
    });

    // Log approval to Google Sheets (non-blocking)
    logAccountApproval(user.name, user.email, user.plan || user.selectedPlan || "").catch(err =>
      console.error("[Google Sheets] Failed to log approval:", err)
    );

    return NextResponse.json({ success: true, user });
  } catch (error) {
    console.error("Admin approve error:", error);
    return NextResponse.json({ error: "حدث خطأ" }, { status: 400 });
  }
}

// DELETE /api/admin/users — reject/delete a user
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("id");
    if (!userId) return NextResponse.json({ error: "معرف المستخدم مطلوب" }, { status: 400 });

    await db.user.delete({ where: { id: userId } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin delete error:", error);
    return NextResponse.json({ error: "حدث خطأ" }, { status: 400 });
  }
}