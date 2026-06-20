import { cookies } from "next/headers";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "sender-pro-secret-key-2024");

export async function getUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    const userId = payload.userId as string;
    const { db } = await import("@/lib/db");
    const user = await db.user.findUnique({ where: { id: userId } });
    if (!user) return null;
    const { password: _, ...safeUser } = user;
    return safeUser;
  } catch {
    return null;
  }
}
