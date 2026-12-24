import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getBookingSettings, updateBookingSettings } from "@/lib/db";

function isValidExternalUrl(value: string): boolean {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export async function GET() {
  const settings = await getBookingSettings();
  return NextResponse.json({ settings });
}

export async function PUT(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const bookingEngineUrl =
      typeof body.bookingEngineUrl === "string"
        ? body.bookingEngineUrl.trim()
        : undefined;

    if (
      typeof bookingEngineUrl === "string" &&
      !isValidExternalUrl(bookingEngineUrl)
    ) {
      return NextResponse.json(
        {
          error:
            "Booking Engine URL must start with https:// or http:// (or leave empty).",
        },
        { status: 400 }
      );
    }

    const notificationEmail =
      typeof body.notificationEmail === "string"
        ? body.notificationEmail.trim()
        : undefined;

    if (
      notificationEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(notificationEmail)
    ) {
      return NextResponse.json(
        { error: "Please enter a valid notification email." },
        { status: 400 }
      );
    }

    const updated = await updateBookingSettings({
      ...(typeof bookingEngineUrl === "string" ? { bookingEngineUrl } : {}),
      ...(typeof body.bookingButtonLabel === "string" &&
      body.bookingButtonLabel.trim()
        ? { bookingButtonLabel: body.bookingButtonLabel.trim().slice(0, 30) }
        : {}),
      ...(typeof body.passQueryParams === "boolean"
        ? { passQueryParams: body.passQueryParams }
        : {}),
      ...(notificationEmail ? { notificationEmail } : {}),
      ...(typeof body.reservationPhone === "string" &&
      body.reservationPhone.trim()
        ? { reservationPhone: body.reservationPhone.trim().slice(0, 40) }
        : {}),
    });

    return NextResponse.json({ settings: updated });
  } catch {
    return NextResponse.json(
      { error: "Unable to save settings." },
      { status: 400 }
    );
  }
}
