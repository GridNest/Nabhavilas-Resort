import { NextResponse } from "next/server";
import { getDatabaseMode, listInquiries, getBookingSettings } from "@/lib/db";

export async function GET() {
  const [inquiries, settings] = await Promise.all([
    listInquiries(),
    getBookingSettings(),
  ]);

  return NextResponse.json({
    ok: true,
    property: "The Nabhavilas, Ujjain",
    agency: "GridNest Web Solutions",
    databaseMode: getDatabaseMode(),
    notificationChannel: "Email (Phase 1 Active) · PulseChat WhatsApp Ready (Phase 2)",
    pmsRedirectConfigured: Boolean(settings.bookingEngineUrl),
    leadsCount: inquiries.length,
    timestamp: new Date().toISOString(),
  });
}
