/**
 * Google Sheets Integration
 * 
 * Uses a Google Apps Script web app URL to append rows to a Google Sheet.
 * 
 * SETUP INSTRUCTIONS:
 * 1. Create a Google Sheet
 * 2. Go to Extensions > Apps Script
 * 3. Paste this code:
 * 
 *    function doPost(e) {
 *      var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
 *      var data = JSON.parse(e.postData.contents);
 *      sheet.appendRow(data.values);
 *      return ContentService.createTextOutput(JSON.stringify({success: true}))
 *        .setMimeType(ContentService.MimeType.JSON);
 *    }
 * 
 *    function doGet(e) {
 *      return ContentService.createTextOutput("Google Sheets webhook is active");
 *    }
 * 
 * 4. Deploy > New deployment > Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the web app URL and paste it in Settings > Google Sheets
 */

const SHEET_URL_KEY = "GOOGLE_SHEETS_WEBHOOK_URL";

export interface SheetRow {
  timestamp: string;
  eventName: string;
  name: string;
  email: string;
  plan?: string;
  amount?: number;
  status: string;
  phone?: string;
  notes?: string;
}

/**
 * Append a row to the configured Google Sheet
 */
export async function appendToSheet(row: SheetRow): Promise<boolean> {
  try {
    const webhookUrl = process.env[SHEET_URL_KEY];
    if (!webhookUrl) {
      console.log("[Google Sheets] No webhook URL configured, skipping");
      return false;
    }

    const values = [
      row.timestamp,
      row.eventName,
      row.name,
      row.email,
      row.plan || "",
      row.amount?.toString() || "",
      row.status,
      row.phone || "",
      row.notes || "",
    ];

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ values }),
    });

    if (!response.ok) {
      console.error("[Google Sheets] Failed to append row:", response.status);
      return false;
    }

    console.log("[Google Sheets] Row appended successfully");
    return true;
  } catch (error) {
    console.error("[Google Sheets] Error appending row:", error);
    return false;
  }
}

/**
 * Log a new signup event to Google Sheets
 */
export async function logSignup(name: string, email: string): Promise<void> {
  await appendToSheet({
    timestamp: new Date().toISOString(),
    eventName: "تسجيل جديد",
    name,
    email,
    status: "في انتظار اختيار الخطة",
  });
}

/**
 * Log a plan selection event to Google Sheets
 */
export async function logPlanSelection(name: string, email: string, planId: string, planName: string, amount: number): Promise<void> {
  await appendToSheet({
    timestamp: new Date().toISOString(),
    eventName: "اختيار خطة",
    name,
    email,
    plan: `${planName} (${planId})`,
    amount,
    status: "في انتظار الدفع",
  });
}

/**
 * Log a payment confirmation event to Google Sheets
 */
export async function logPaymentConfirmation(name: string, email: string, planName: string, amount: number): Promise<void> {
  await appendToSheet({
    timestamp: new Date().toISOString(),
    eventName: "تأكيد دفع",
    name,
    email,
    plan: planName,
    amount,
    status: "في انتظار الموافقة",
  });
}

/**
 * Log account approval to Google Sheets
 */
export async function logAccountApproval(name: string, email: string, planName: string): Promise<void> {
  await appendToSheet({
    timestamp: new Date().toISOString(),
    eventName: "تفعيل حساب",
    name,
    email,
    plan: planName,
    status: "مُفعّل",
  });
}

/**
 * Test the Google Sheets webhook connection
 */
export async function testWebhookConnection(url: string): Promise<{ success: boolean; message: string }> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        values: ["اختبار", "اتصال", "نجح", new Date().toISOString()],
      }),
    });

    if (response.ok) {
      return { success: true, message: "تم الاتصال بنجاح بجوجل شيت!" };
    }
    return { success: false, message: `فشل الاتصال: ${response.status} ${response.statusText}` };
  } catch (error) {
    return { success: false, message: `خطأ في الاتصال: ${error instanceof Error ? error.message : "خطأ غير معروف"}` };
  }
}

/**
 * Get the current webhook URL from environment
 */
export function getWebhookUrl(): string {
  return process.env[SHEET_URL_KEY] || "";
}