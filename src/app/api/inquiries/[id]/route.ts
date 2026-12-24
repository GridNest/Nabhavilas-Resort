import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteInquiry, updateInquiry } from "@/lib/db";
import { INQUIRY_VALIDATION_RULES } from "@/lib/mongo-schema";
import type { InquiryStatus } from "@/lib/types";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await request.json()) as Record<string, unknown>;

  const updates: { status?: InquiryStatus; staffNotes?: string } = {};
  if (typeof body.status === "string") {
    if (
      !(
        INQUIRY_VALIDATION_RULES.allowedStatuses as readonly string[]
      ).includes(body.status)
    ) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }
    updates.status = body.status as InquiryStatus;
  }

  if (typeof body.staffNotes === "string") {
    updates.staffNotes = body.staffNotes.slice(0, 1000);
  }

  const inquiry = await updateInquiry(id, updates);
  if (!inquiry) {
    return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
  }

  return NextResponse.json({ inquiry });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const removed = await deleteInquiry(id);
  if (!removed) {
    return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
