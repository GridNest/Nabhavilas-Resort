"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Compass,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { UJJAIN_DISTANCES } from "@/lib/catalog";
import type { Inquiry, InquiryType } from "@/lib/types";
import { RevealOnScroll } from "./RevealOnScroll";

export interface ConciergePrefill {
  type: InquiryType;
  preference?: string;
  checkIn?: string;
  checkOut?: string;
  guestsCount?: string;
}

interface ConciergeFormProps {
  reservationPhone: string;
  notificationEmail: string;
  prefill?: ConciergePrefill | null;
}

const INQUIRY_OPTIONS: Array<{ value: InquiryType; label: string }> = [
  { value: "stay", label: "Room / Suite Stay" },
  { value: "wedding_banquet", label: "Wedding & Banquet" },
  { value: "dining", label: "Restaurant & Dining" },
  { value: "corporate", label: "Corporate Retreat" },
  { value: "general", label: "General Concierge" },
];

export function ConciergeForm({
  reservationPhone,
  notificationEmail,
  prefill,
}: ConciergeFormProps) {
  const [type, setType] = useState<InquiryType>(prefill?.type ?? "stay");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [checkIn, setCheckIn] = useState(prefill?.checkIn ?? "");
  const [checkOut, setCheckOut] = useState(prefill?.checkOut ?? "");
  const [guestsCount, setGuestsCount] = useState(
    prefill?.guestsCount ?? "2 Adults"
  );
  const [preference, setPreference] = useState(prefill?.preference ?? "");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<Inquiry | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          fullName,
          email,
          phone,
          checkIn,
          checkOut,
          guestsCount,
          suiteOrVenuePreference: preference,
          message,
        }),
      });

      const data = (await res.json()) as {
        inquiry?: Inquiry;
        error?: string;
      };

      if (!res.ok || !data.inquiry) {
        setError(data.error || "Unable to submit inquiry. Please try again.");
      } else {
        setSubmitted(data.inquiry);
        setFullName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }
    } catch {
      setError("Network error while reaching the reservation desk.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="concierge"
      className="parallax-backdrop relative border-t border-gold/25 py-16 sm:py-24"
      style={{ backgroundImage: "url('/images/parallax-courtyard.jpg')" }}
    >
      <div className="pointer-events-none absolute inset-0 bg-sandstone/86 backdrop-blur-[1px]" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Side: Ujjain Location & Royal Concierge Info */}
          <RevealOnScroll className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-display text-[11px] uppercase tracking-[0.34em] text-gold">
                Royal Concierge &amp; Location
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal text-espresso sm:text-5xl">
                Begin Your Sojourn in Ujjain
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-taupe sm:text-base">
                Whether planning a serene pilgrimage stay, an opulent
                destination wedding, or a candlelight dinner at Swarna Mahal,
                our Palace Concierge responds within 2 hours.
              </p>

              <div className="mt-8 space-y-5 border-y border-gold/25 py-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-espresso">
                      The Nabhavilas Palace Estate
                    </p>
                    <p className="mt-1 text-sm text-taupe">
                      Kshipra Heritage Boulevard, Near Nanakheda Royal Sector,
                      Ujjain, Madhya Pradesh 456010
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-espresso">
                      24×7 Palace Reservations
                    </p>
                    <p className="mt-1 text-sm text-taupe">{reservationPhone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-espresso">
                      Concierge &amp; Events Desk
                    </p>
                    <p className="mt-1 text-sm text-taupe">
                      {notificationEmail}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                  <Compass className="h-4 w-4" />
                  <span>Sacred &amp; Transit Proximity</span>
                </div>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {UJJAIN_DISTANCES.map((d) => (
                    <div
                      key={d.label}
                      className="border border-gold/20 bg-ivory/80 p-3"
                    >
                      <p className="text-xs font-medium text-espresso">
                        {d.label}
                      </p>
                      <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-gold">
                        {d.time}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right Side: Interactive Multi-Purpose Inquiry Form */}
          <RevealOnScroll className="lg:col-span-7" delayMs={120}>
            <div className="border border-gold/30 bg-ivory p-7 shadow-[0_24px_65px_rgba(38,31,27,0.08)] sm:p-10">
              {submitted ? (
                <div className="py-6 text-center sm:py-10">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald" />
                  <p className="mt-4 font-display text-xs uppercase tracking-[0.3em] text-gold">
                    Inquiry Registered
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-medium text-espresso">
                    Thank You, {submitted.fullName}
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-taupe">
                    Your inquiry has been logged with our Reservation Desk and
                    an instant email alert was routed to{" "}
                    <span className="font-medium text-espresso">
                      {submitted.emailAlertSentTo}
                    </span>
                    .
                  </p>

                  <div className="mx-auto mt-6 max-w-md border border-gold/30 bg-sandstone/60 p-4 text-left text-xs">
                    <div className="flex justify-between border-b border-gold/20 pb-2">
                      <span className="uppercase tracking-[0.18em] text-taupe">
                        Reference ID
                      </span>
                      <span className="font-semibold text-espresso">
                        {submitted.referenceCode}
                      </span>
                    </div>
                    <div className="mt-2 flex justify-between">
                      <span className="uppercase tracking-[0.18em] text-taupe">
                        Alert Channel
                      </span>
                      <span className="font-medium text-emerald">
                        {submitted.emailAlertPreview.channel}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="cursor-pointer bg-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-gold hover:text-obsidian"
                    >
                      Submit Another Inquiry
                    </button>
                    <a
                      href="/admin"
                      className="inline-flex items-center border border-espresso/25 px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-espresso transition-colors hover:border-gold hover:text-gold"
                    >
                      View Lead in Admin Portal
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                      Select Purpose of Inquiry
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {INQUIRY_OPTIONS.map((opt) => {
                        const active = type === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setType(opt.value)}
                            className={`cursor-pointer border px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                              active
                                ? "border-espresso bg-espresso text-ivory"
                                : "border-gold/30 bg-sandstone/40 text-espresso hover:border-gold"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g., Vikramaditya Singhania"
                        className="mt-1.5 w-full border border-gold/30 bg-ivory px-4 py-3 text-sm text-espresso outline-none transition-colors focus:border-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1.5 w-full border border-gold/30 bg-ivory px-4 py-3 text-sm text-espresso outline-none transition-colors focus:border-gold"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="guest@domain.com"
                        className="mt-1.5 w-full border border-gold/30 bg-ivory px-4 py-3 text-sm text-espresso outline-none transition-colors focus:border-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                        Preferred Suite / Venue
                      </label>
                      <input
                        type="text"
                        value={preference}
                        onChange={(e) => setPreference(e.target.value)}
                        placeholder="Maharaja Suite / Darbar Hall / Swarna Mahal"
                        className="mt-1.5 w-full border border-gold/30 bg-ivory px-4 py-3 text-sm text-espresso outline-none transition-colors focus:border-gold"
                      />
                    </div>
                  </div>

                  {type !== "general" && (
                    <div className="grid gap-5 sm:grid-cols-3">
                      <div>
                        <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                          {type === "dining" ? "Dining Date" : "Check-In / Event Date"}
                        </label>
                        <input
                          type="date"
                          value={checkIn}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="mt-1.5 w-full border border-gold/30 bg-ivory px-3.5 py-2.5 text-sm text-espresso outline-none transition-colors focus:border-gold"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                          {type === "dining" ? "Preferred Slot" : "Check-Out Date"}
                        </label>
                        {type === "dining" ? (
                          <input
                            type="text"
                            value={checkOut}
                            onChange={(e) => setCheckOut(e.target.value)}
                            placeholder="Dinner 8:00 PM"
                            className="mt-1.5 w-full border border-gold/30 bg-ivory px-3.5 py-2.5 text-sm text-espresso outline-none transition-colors focus:border-gold"
                          />
                        ) : (
                          <input
                            type="date"
                            value={checkOut}
                            onChange={(e) => setCheckOut(e.target.value)}
                            className="mt-1.5 w-full border border-gold/30 bg-ivory px-3.5 py-2.5 text-sm text-espresso outline-none transition-colors focus:border-gold"
                          />
                        )}
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                          Guests / Gathering
                        </label>
                        <input
                          type="text"
                          value={guestsCount}
                          onChange={(e) => setGuestsCount(e.target.value)}
                          placeholder="2 Adults / 350 Guests"
                          className="mt-1.5 w-full border border-gold/30 bg-ivory px-3.5 py-2.5 text-sm text-espresso outline-none transition-colors focus:border-gold"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                      Bespoke Requests &amp; Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your stay dates, temple darshan transfer needs, dietary requests, or wedding celebration details..."
                      className="mt-1.5 w-full border border-gold/30 bg-ivory px-4 py-3 text-sm text-espresso outline-none transition-colors focus:border-gold"
                    />
                  </div>

                  {error && (
                    <p className="border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-800">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <p className="text-[11px] text-taupe">
                      Instant reservation alert sent via Email to{" "}
                      <span className="font-medium text-espresso">
                        {notificationEmail}
                      </span>
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex cursor-pointer items-center gap-2.5 bg-espresso px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-gold hover:text-obsidian disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>
                        {submitting ? "Sending to Concierge..." : "Send Royal Inquiry"}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
