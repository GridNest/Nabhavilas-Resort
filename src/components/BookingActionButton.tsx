"use client";

import React from "react";
import { ArrowUpRight, CalendarCheck2, X } from "lucide-react";
import type { BookingSettings } from "@/lib/types";

export interface BookingParams {
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  suiteName?: string;
}

export function buildBookingRedirectUrl(
  settings: BookingSettings,
  params?: BookingParams
): string | null {
  const raw = settings.bookingEngineUrl?.trim();
  if (!raw) return null;

  try {
    const url = new URL(raw);
    if (settings.passQueryParams && params) {
      if (params.checkIn) url.searchParams.set("checkin", params.checkIn);
      if (params.checkOut) url.searchParams.set("checkout", params.checkOut);
      if (params.guests) url.searchParams.set("guests", params.guests);
      if (params.suiteName) url.searchParams.set("suite", params.suiteName);
    }
    return url.toString();
  } catch {
    return null;
  }
}

interface PmsFallbackModalProps {
  open: boolean;
  onClose: () => void;
  onProceedToInquiry: () => void;
  params?: BookingParams;
}

export function PmsFallbackModal({
  open,
  onClose,
  onProceedToInquiry,
  params,
}: PmsFallbackModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pms-modal-title"
    >
      <div className="relative w-full max-w-lg border border-gold/30 bg-ivory p-8 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 text-taupe transition-colors hover:text-espresso"
          aria-label="Close reservation dialog"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.24em] text-gold">
          <CalendarCheck2 className="h-4 w-4" />
          <span>Royal Reservation Desk</span>
        </div>

        <h3
          id="pms-modal-title"
          className="font-serif text-3xl font-medium text-espresso"
        >
          Reserve Your Palace Stay
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-taupe">
          Our direct PMS booking engine link can be connected in one click from
          the{" "}
          <span className="font-medium text-espresso">Admin Portal</span>{" "}
          (any external booking engine URL like eZee, AxisRooms, or STAAH). Once
          saved, every <span className="font-medium">Book Now</span> button
          redirects guests seamlessly to your live booking engine.
        </p>

        {(params?.checkIn || params?.suiteName || params?.guests) && (
          <div className="mt-5 border border-gold/25 bg-sandstone/70 p-4 text-xs text-espresso">
            <p className="font-semibold uppercase tracking-[0.18em] text-gold">
              Selected Stay Preferences
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {params.suiteName && (
                <div>
                  <span className="text-taupe">Suite:</span>{" "}
                  <span className="font-medium">{params.suiteName}</span>
                </div>
              )}
              {params.guests && (
                <div>
                  <span className="text-taupe">Guests:</span>{" "}
                  <span className="font-medium">{params.guests}</span>
                </div>
              )}
              {params.checkIn && (
                <div>
                  <span className="text-taupe">Check-in:</span>{" "}
                  <span className="font-medium">{params.checkIn}</span>
                </div>
              )}
              {params.checkOut && (
                <div>
                  <span className="text-taupe">Check-out:</span>{" "}
                  <span className="font-medium">{params.checkOut}</span>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onProceedToInquiry}
            className="inline-flex flex-1 items-center justify-center gap-2 bg-espresso px-5 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-gold hover:text-obsidian"
          >
            <span>Send Concierge Request</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <a
            href="/admin"
            className="inline-flex items-center justify-center border border-espresso/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-espresso transition-colors hover:border-gold hover:text-gold"
          >
            Configure PMS Link
          </a>
        </div>
      </div>
    </div>
  );
}
