import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { createInquiry, listInquiries } from "@/lib/db";
import { INQUIRY_VALIDATION_RULES } from "@/lib/mongo-schema";
import type { InquiryType } from "@/lib/types";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const inquiries = await listInquiries();
  return NextResponse.json({ inquiries });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const type = typeof body.type === "string" ? body.type : "stay";

    if (!fullName || fullName.length > INQUIRY_VALIDATION_RULES.maxNameLength) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!phone || phone.replace(/\D/g, "").length < 8) {
      return NextResponse.json(
        { error: "Please provide a valid phone or WhatsApp number." },
        { status: 400 }
      );
    }

    if (!message || message.length > INQUIRY_VALIDATION_RULES.maxMessageLength) {
      return NextResponse.json(
        { error: "Please include brief details about your stay or event." },
        { status: 400 }
      );
    }

    const validType = (
      INQUIRY_VALIDATION_RULES.allowedTypes as readonly string[]
    ).includes(type)
      ? (type as InquiryType)
      : "general";

    const inquiry = await createInquiry({
      type: validType,
      fullName,
      email,
      phone,
      checkIn: typeof body.checkIn === "string" ? body.checkIn : undefined,
      checkOut: typeof body.checkOut === "string" ? body.checkOut : undefined,
      guestsCount:
        typeof body.guestsCount === "string" ? body.guestsCount : undefined,
      suiteOrVenuePreference:
        typeof body.suiteOrVenuePreference === "string"
          ? body.suiteOrVenuePreference
          : undefined,
      message,
    });

    return NextResponse.json({ inquiry }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to process inquiry right now." },
      { status: 400 }
    );
  }
}
