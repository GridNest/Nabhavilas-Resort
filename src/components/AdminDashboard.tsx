"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  ExternalLink,
  KeyRound,
  Link2,
  LogOut,
  Mail,
  MessageSquarePlus,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import type {
  BookingSettings,
  Inquiry,
  InquiryStatus,
  InquiryType,
} from "@/lib/types";
import { PalaceCrest } from "./PalaceCrest";

interface AdminDashboardProps {
  initialAuthenticated: boolean;
  initialInquiries: Inquiry[];
  initialSettings: BookingSettings;
  databaseMode: "mongodb-configured" | "local-json-demo";
}

const STATUS_BADGE: Record<InquiryStatus, { label: string; classes: string }> = {
  new: {
    label: "New Lead",
    classes: "border-amber-300 bg-amber-50 text-amber-900",
  },
  contacted: {
    label: "Contacted",
    classes: "border-sky-300 bg-sky-50 text-sky-900",
  },
  proposal_sent: {
    label: "Proposal Sent",
    classes: "border-purple-300 bg-purple-50 text-purple-900",
  },
  confirmed: {
    label: "Confirmed",
    classes: "border-emerald-300 bg-emerald-50 text-emerald-900",
  },
  archived: {
    label: "Archived",
    classes: "border-stone-300 bg-stone-100 text-stone-700",
  },
};

const TYPE_LABEL: Record<InquiryType, string> = {
  stay: "Room Stay",
  wedding_banquet: "Wedding / Banquet",
  dining: "Dining / Table",
  corporate: "Corporate Retreat",
  general: "General Concierge",
};

export function AdminDashboard({
  initialAuthenticated,
  initialInquiries,
  initialSettings,
  databaseMode,
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [loginEmail, setLoginEmail] = useState("admin@nabhavilas.com");
  const [loginPassword, setLoginPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries);
  const [settings, setSettings] = useState<BookingSettings>(initialSettings);

  // Filters
  const [typeFilter, setTypeFilter] = useState<"all" | InquiryType>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | InquiryStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(
    initialInquiries[0]?.id ?? null
  );
  const [notesDraft, setNotesDraft] = useState(
    initialInquiries[0]?.staffNotes ?? ""
  );
  const [savingLead, setSavingLead] = useState(false);

  // PMS Booking URL & Email settings state
  const [bookingUrlInput, setBookingUrlInput] = useState(
    initialSettings.bookingEngineUrl
  );
  const [bookingLabelInput, setBookingLabelInput] = useState(
    initialSettings.bookingButtonLabel
  );
  const [passParamsInput, setPassParamsInput] = useState(
    initialSettings.passQueryParams
  );
  const [notificationEmailInput, setNotificationEmailInput] = useState(
    initialSettings.notificationEmail
  );
  const [reservationPhoneInput, setReservationPhoneInput] = useState(
    initialSettings.reservationPhone
  );
  const [settingsNotice, setSettingsNotice] = useState<string | null>(null);
  const [settingsError, setSettingsError] = useState<string | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);

  const selectedLead = useMemo(
    () => inquiries.find((item) => item.id === selectedLeadId) ?? null,
    [inquiries, selectedLeadId]
  );

  const filteredInquiries = useMemo(() => {
    return inquiries.filter((lead) => {
      if (typeFilter !== "all" && lead.type !== typeFilter) return false;
      if (statusFilter !== "all" && lead.status !== statusFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay =
          `${lead.fullName} ${lead.email} ${lead.phone} ${lead.referenceCode} ${lead.suiteOrVenuePreference || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [inquiries, typeFilter, statusFilter, searchQuery]);

  async function refreshData() {
    const [inqRes, setRes] = await Promise.all([
      fetch("/api/inquiries"),
      fetch("/api/settings"),
    ]);
    if (inqRes.ok) {
      const data = (await inqRes.json()) as { inquiries: Inquiry[] };
      setInquiries(data.inquiries);
      if (!selectedLeadId && data.inquiries[0]) {
        setSelectedLeadId(data.inquiries[0].id);
        setNotesDraft(data.inquiries[0].staffNotes);
      } else if (selectedLeadId) {
        const refreshed = data.inquiries.find((x) => x.id === selectedLeadId);
        if (refreshed) setNotesDraft(refreshed.staffNotes);
      }
    }
    if (setRes.ok) {
      const data = (await setRes.json()) as { settings: BookingSettings };
      setSettings(data.settings);
      setBookingUrlInput(data.settings.bookingEngineUrl);
      setBookingLabelInput(data.settings.bookingButtonLabel);
      setPassParamsInput(data.settings.passQueryParams);
      setNotificationEmailInput(data.settings.notificationEmail);
      setReservationPhoneInput(data.settings.reservationPhone);
    }
  }

  async function handleLogin(mode: "demo" | "credentials", e?: React.FormEvent) {
    if (e) e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "demo"
            ? { mode: "demo" }
            : { mode: "credentials", email: loginEmail, password: loginPassword }
        ),
      });
      const data = (await res.json()) as {
        authenticated?: boolean;
        error?: string;
      };
      if (!res.ok || !data.authenticated) {
        setAuthError(data.error || "Sign in failed.");
      } else {
        setAuthenticated(true);
        await refreshData();
      }
    } catch {
      setAuthError("Network error while signing in.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth", { method: "DELETE" });
    setAuthenticated(false);
  }

  async function handleUpdateLead(
    id: string,
    updates: { status?: InquiryStatus; staffNotes?: string }
  ) {
    setSavingLead(true);
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        const data = (await res.json()) as { inquiry: Inquiry };
        setInquiries((prev) =>
          prev.map((item) => (item.id === id ? data.inquiry : item))
        );
      }
    } finally {
      setSavingLead(false);
    }
  }

  async function handleDeleteLead(id: string) {
    const res = await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      const next = inquiries.filter((item) => item.id !== id);
      setInquiries(next);
      if (selectedLeadId === id) {
        setSelectedLeadId(next[0]?.id ?? null);
      }
    }
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    setSettingsNotice(null);
    setSettingsError(null);
    setSavingSettings(true);

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingEngineUrl: bookingUrlInput,
          bookingButtonLabel: bookingLabelInput,
          passQueryParams: passParamsInput,
          notificationEmail: notificationEmailInput,
          reservationPhone: reservationPhoneInput,
        }),
      });
      const data = (await res.json()) as {
        settings?: BookingSettings;
        error?: string;
      };
      if (!res.ok || !data.settings) {
        setSettingsError(data.error || "Unable to save settings.");
      } else {
        setSettings(data.settings);
        setSettingsNotice(
          data.settings.bookingEngineUrl
            ? "Saved! Every 'Book Now' button on the live website now redirects to your configured Booking Engine URL."
            : "Saved! 'Book Now' is using the built-in Reservation Inquiry fallback until a PMS URL is added."
        );
      }
    } catch {
      setSettingsError("Network error while saving settings.");
    } finally {
      setSavingSettings(false);
    }
  }

  function exportCsv() {
    const headers = [
      "Reference",
      "Type",
      "Status",
      "Full Name",
      "Email",
      "Phone",
      "Check-In",
      "Check-Out",
      "Guests",
      "Preference",
      "Message",
      "Staff Notes",
      "Created At",
    ];
    const escapeCell = (val?: string) =>
      `"${(val || "").replace(/"/g, '""').replace(/\n/g, " ")}"`;

    const rows = filteredInquiries.map((lead) =>
      [
        lead.referenceCode,
        TYPE_LABEL[lead.type],
        STATUS_BADGE[lead.status].label,
        lead.fullName,
        lead.email,
        lead.phone,
        lead.checkIn,
        lead.checkOut,
        lead.guestsCount,
        lead.suiteOrVenuePreference,
        lead.message,
        lead.staffNotes,
        lead.createdAt,
      ]
        .map(escapeCell)
        .join(",")
    );

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `nabhavilas-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  /* ============================================================
     LOGIN SCREEN (With 1-Click Demo Admin Access)
     ============================================================ */
  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-obsidian px-5 py-12 text-ivory">
        <div className="w-full max-w-md border border-gold-light/30 bg-ivory p-8 text-espresso shadow-2xl sm:p-10">
          <div className="flex flex-col items-center text-center">
            <PalaceCrest size={48} className="text-gold" />
            <p className="mt-4 font-display text-sm font-semibold tracking-[0.26em] text-espresso">
              THE NABHAVILAS
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.28em] text-gold">
              Executive Leads &amp; Booking Portal
            </p>
          </div>

          {/* 1-Click Demo Button for Instant Presentation */}
          <div className="mt-7 border border-gold/35 bg-sandstone/70 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-espresso">
              Client Presentation Mode
            </p>
            <p className="mt-1 text-xs text-taupe">
              Sign in instantly without typing credentials during your live
              walkthrough.
            </p>
            <button
              type="button"
              disabled={authLoading}
              onClick={() => handleLogin("demo")}
              className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-gold px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian transition-colors hover:bg-espresso hover:text-ivory disabled:opacity-60"
            >
              <Sparkles className="h-4 w-4" />
              <span>Demo Admin Login (1-Click)</span>
            </button>
          </div>

          <div className="my-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-taupe">
            <div className="h-px flex-1 bg-gold/25" />
            <span>Or Staff Credentials</span>
            <div className="h-px flex-1 bg-gold/25" />
          </div>

          <form
            onSubmit={(e) => handleLogin("credentials", e)}
            className="space-y-4"
          >
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-taupe">
                Administrator Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="mt-1.5 w-full border border-gold/30 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-taupe">
                Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Default demo: Nabhavilas@2026"
                className="mt-1.5 w-full border border-gold/30 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-gold"
              />
            </div>

            {authError && (
              <p className="border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-800">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-espresso px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-gold hover:text-obsidian disabled:opacity-60"
            >
              <KeyRound className="h-4 w-4" />
              <span>Sign In</span>
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between border-t border-gold/20 pt-4 text-xs text-taupe">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 hover:text-gold"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Website</span>
            </Link>
            <span>GridNest Web Solutions</span>
          </div>
        </div>
      </div>
    );
  }

  const newLeadsCount = inquiries.filter((l) => l.status === "new").length;
  const weddingLeadsCount = inquiries.filter(
    (l) => l.type === "wedding_banquet"
  ).length;

  return (
    <div className="min-h-screen bg-ivory text-espresso">
      {/* Top Admin Header */}
      <header className="border-b border-gold/25 bg-obsidian text-ivory">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <PalaceCrest size={36} className="text-gold-light" />
            <div>
              <h1 className="font-display text-base font-semibold tracking-[0.22em]">
                THE NABHAVILAS · ADMIN PORTAL
              </h1>
              <p className="text-[10px] uppercase tracking-[0.22em] text-gold-light/85">
                Leads CRM &amp; Booking Engine Configuration
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-ivory/80">
              DB:{" "}
              {databaseMode === "mongodb-configured"
                ? "MongoDB Connected"
                : "Local Demo Store (MongoDB Ready)"}
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 border border-gold-light/60 px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] text-gold-light transition-colors hover:bg-gold hover:text-obsidian"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>View Live Site</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-white/20 px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] text-ivory/80 transition-colors hover:border-white/50"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-5 py-8 lg:px-8">
        {/* KPI Overview Strip */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border border-gold/25 bg-white p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-taupe">
              Total Concierge Leads
            </p>
            <p className="mt-2 font-serif text-4xl font-semibold text-espresso">
              {inquiries.length}
            </p>
            <p className="mt-1 text-xs text-taupe">
              Across stay, wedding &amp; dining inquiries
            </p>
          </div>

          <div className="border border-gold/25 bg-white p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-taupe">
              Awaiting Follow-Up
            </p>
            <p className="mt-2 font-serif text-4xl font-semibold text-amber-800">
              {newLeadsCount}
            </p>
            <p className="mt-1 text-xs text-taupe">
              Priority inquiries marked &ldquo;New Lead&rdquo;
            </p>
          </div>

          <div className="border border-gold/25 bg-white p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-taupe">
              Banquet &amp; Wedding Leads
            </p>
            <p className="mt-2 font-serif text-4xl font-semibold text-emerald">
              {weddingLeadsCount}
            </p>
            <p className="mt-1 text-xs text-taupe">
              High-ticket event proposals
            </p>
          </div>

          <div className="border border-gold/25 bg-white p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-taupe">
              Book Now Redirect
            </p>
            <p className="mt-2 font-serif text-2xl font-semibold text-espresso">
              {settings.bookingEngineUrl ? "PMS URL Active" : "Inquiry Mode"}
            </p>
            <p className="mt-2 truncate text-xs text-gold">
              {settings.bookingEngineUrl ||
                "Paste external PMS link below"}
            </p>
          </div>
        </section>

        {/* ============================================================
            SECTION 1: PMS BOOKING ENGINE REDIRECT & EMAIL SETTINGS
           ============================================================ */}
        <section className="border border-gold/30 bg-sandstone/40 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                <Link2 className="h-4 w-4" />
                <span>Book Now Redirect &amp; Alert Configuration</span>
              </div>
              <h2 className="mt-1 font-serif text-3xl font-medium text-espresso">
                PMS / Booking Engine Link Control
              </h2>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-taupe">
                Paste your resort&apos;s PMS or booking engine URL here (e.g.,
                eZee, AxisRooms, STAAH, Cloudbeds). Every{" "}
                <strong className="text-espresso">Book Now</strong> button on
                the website will automatically redirect guests to this link.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSaveSettings}
            className="mt-6 grid gap-5 lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-espresso">
                External PMS / Booking Engine URL
              </label>
              <input
                type="url"
                value={bookingUrlInput}
                onChange={(e) => setBookingUrlInput(e.target.value)}
                placeholder="https://bookings.nabhavilas.com (leave empty for Inquiry fallback)"
                className="mt-1.5 w-full border border-gold/35 bg-white px-4 py-3 text-sm text-espresso outline-none focus:border-gold"
              />
            </div>

            <div className="lg:col-span-3">
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-espresso">
                Button Label
              </label>
              <input
                type="text"
                value={bookingLabelInput}
                onChange={(e) => setBookingLabelInput(e.target.value)}
                placeholder="Book Now"
                className="mt-1.5 w-full border border-gold/35 bg-white px-4 py-3 text-sm text-espresso outline-none focus:border-gold"
              />
            </div>

            <div className="lg:col-span-3">
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-espresso">
                Reservation Alert Email
              </label>
              <input
                type="email"
                value={notificationEmailInput}
                onChange={(e) => setNotificationEmailInput(e.target.value)}
                className="mt-1.5 w-full border border-gold/35 bg-white px-4 py-3 text-sm text-espresso outline-none focus:border-gold"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 lg:col-span-12">
              <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-espresso">
                <input
                  type="checkbox"
                  checked={passParamsInput}
                  onChange={(e) => setPassParamsInput(e.target.checked)}
                  className="h-4 w-4 accent-gold"
                />
                <span>
                  Append selected Check-In, Check-Out &amp; Guests as URL query
                  parameters when redirecting
                </span>
              </label>

              <button
                type="submit"
                disabled={savingSettings}
                className="inline-flex cursor-pointer items-center gap-2 bg-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-gold hover:text-obsidian disabled:opacity-60"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {savingSettings ? "Saving..." : "Save Live Configuration"}
                </span>
              </button>
            </div>
          </form>

          {settingsNotice && (
            <p className="mt-4 border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-900">
              {settingsNotice}
            </p>
          )}
          {settingsError && (
            <p className="mt-4 border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-800">
              {settingsError}
            </p>
          )}
        </section>

        {/* ============================================================
            SECTION 2: LEADS & INQUIRIES CRM
           ============================================================ */}
        <section className="border border-gold/30 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/20 p-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
                Contact Form &amp; Concierge Leads
              </p>
              <h2 className="mt-1 font-serif text-3xl font-medium text-espresso">
                Guest Inquiries Inbox
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={refreshData}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-gold/35 px-3.5 py-2 text-xs text-espresso hover:border-gold"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Refresh</span>
              </button>
              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex cursor-pointer items-center gap-1.5 bg-espresso px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-ivory hover:bg-gold hover:text-obsidian"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex flex-wrap items-center gap-3 border-b border-gold/15 bg-sandstone/30 px-6 py-4">
            <div className="relative min-w-[220px] flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by guest name, ref ID, phone, or suite..."
                className="w-full border border-gold/30 bg-white py-2 pl-9 pr-3 text-xs outline-none focus:border-gold"
              />
            </div>

            <select
              value={typeFilter}
              onChange={(e) =>
                setTypeFilter(e.target.value as "all" | InquiryType)
              }
              className="border border-gold/30 bg-white px-3 py-2 text-xs outline-none"
            >
              <option value="all">All Inquiry Types</option>
              <option value="stay">Room Stay</option>
              <option value="wedding_banquet">Wedding / Banquet</option>
              <option value="dining">Dining / Table</option>
              <option value="corporate">Corporate Retreat</option>
              <option value="general">General</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "all" | InquiryStatus)
              }
              className="border border-gold/30 bg-white px-3 py-2 text-xs outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="new">New Lead</option>
              <option value="contacted">Contacted</option>
              <option value="proposal_sent">Proposal Sent</option>
              <option value="confirmed">Confirmed</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          <div className="grid lg:grid-cols-12">
            {/* Lead List */}
            <div className="divide-y divide-gold/15 border-r border-gold/20 lg:col-span-5">
              {filteredInquiries.length === 0 ? (
                <p className="p-8 text-center text-sm text-taupe">
                  No inquiries match your current filter.
                </p>
              ) : (
                filteredInquiries.map((lead) => {
                  const active = lead.id === selectedLead?.id;
                  const badge = STATUS_BADGE[lead.status];
                  return (
                    <button
                      key={lead.id}
                      type="button"
                      onClick={() => {
                        setSelectedLeadId(lead.id);
                        setNotesDraft(lead.staffNotes);
                      }}
                      className={`block w-full cursor-pointer p-5 text-left transition-colors ${
                        active
                          ? "border-l-4 border-l-gold bg-sandstone/60"
                          : "hover:bg-sandstone/25"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                          {lead.referenceCode} · {TYPE_LABEL[lead.type]}
                        </span>
                        <span
                          className={`border px-2 py-0.5 text-[10px] font-medium ${badge.classes}`}
                        >
                          {badge.label}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-serif text-xl font-medium text-espresso">
                        {lead.fullName}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-xs text-taupe">
                        {lead.suiteOrVenuePreference || lead.message}
                      </p>
                    </button>
                  );
                })
              )}
            </div>

            {/* Lead Detail Inspector */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              {selectedLead ? (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gold/20 pb-5">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                        {selectedLead.referenceCode} ·{" "}
                        {TYPE_LABEL[selectedLead.type]}
                      </p>
                      <h3 className="mt-1 font-serif text-3xl font-medium text-espresso">
                        {selectedLead.fullName}
                      </h3>
                      <p className="mt-1 text-xs text-taupe">
                        {selectedLead.email} · {selectedLead.phone}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={selectedLead.status}
                        disabled={savingLead}
                        onChange={(e) =>
                          handleUpdateLead(selectedLead.id, {
                            status: e.target.value as InquiryStatus,
                          })
                        }
                        className="border border-gold/40 bg-ivory px-3 py-2 text-xs font-medium text-espresso outline-none"
                      >
                        <option value="new">New Lead</option>
                        <option value="contacted">Contacted</option>
                        <option value="proposal_sent">Proposal Sent</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="archived">Archived</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => handleDeleteLead(selectedLead.id)}
                        className="cursor-pointer border border-red-200 p-2 text-red-700 transition-colors hover:bg-red-50"
                        title="Delete lead"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-4 bg-sandstone/40 p-4 text-xs sm:grid-cols-3">
                    <div>
                      <span className="uppercase tracking-[0.16em] text-taupe">
                        Preference
                      </span>
                      <p className="mt-1 font-medium text-espresso">
                        {selectedLead.suiteOrVenuePreference || "Not specified"}
                      </p>
                    </div>
                    <div>
                      <span className="uppercase tracking-[0.16em] text-taupe">
                        Dates / Slot
                      </span>
                      <p className="mt-1 font-medium text-espresso">
                        {selectedLead.checkIn || "Flexible"}
                        {selectedLead.checkOut
                          ? ` → ${selectedLead.checkOut}`
                          : ""}
                      </p>
                    </div>
                    <div>
                      <span className="uppercase tracking-[0.16em] text-taupe">
                        Guests
                      </span>
                      <p className="mt-1 font-medium text-espresso">
                        {selectedLead.guestsCount || "Not specified"}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-taupe">
                      Guest Message
                    </p>
                    <p className="mt-2 border border-gold/20 bg-ivory p-4 text-sm leading-relaxed text-espresso">
                      {selectedLead.message}
                    </p>
                  </div>

                  {/* Email Notification Audit Card */}
                  <div className="border border-emerald-200 bg-emerald-50/60 p-4 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.18em] text-emerald-900">
                        <Mail className="h-3.5 w-3.5" />
                        Email Alert Dispatched ({selectedLead.emailAlertPreview.channel})
                      </span>
                      <span className="text-emerald-800/80">
                        To: {selectedLead.emailAlertSentTo}
                      </span>
                    </div>
                    <p className="mt-1.5 text-emerald-950">
                      Subject: {selectedLead.emailAlertPreview.subject}
                    </p>
                  </div>

                  {/* Staff Follow-up Notes */}
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-taupe">
                      Internal Reservation Notes
                    </label>
                    <textarea
                      rows={3}
                      value={notesDraft}
                      onChange={(e) => setNotesDraft(e.target.value)}
                      placeholder="Add call summary, quotation amount, or follow-up date..."
                      className="mt-1.5 w-full border border-gold/30 bg-ivory p-3 text-sm text-espresso outline-none focus:border-gold"
                    />
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={`mailto:${selectedLead.email}?subject=Re: ${encodeURIComponent(
                          selectedLead.referenceCode
                        )} — The Nabhavilas, Ujjain`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-gold hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Reply via Email</span>
                      </a>

                      <button
                        type="button"
                        disabled={savingLead}
                        onClick={() =>
                          handleUpdateLead(selectedLead.id, {
                            staffNotes: notesDraft,
                          })
                        }
                        className="cursor-pointer bg-espresso px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-gold hover:text-obsidian disabled:opacity-60"
                      >
                        {savingLead ? "Saving..." : "Save Staff Notes"}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="py-12 text-center text-sm text-taupe">
                  Select an inquiry from the inbox to inspect details.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Subtle Phase-2 GridNest Upgrade Roadmap */}
        <section className="flex flex-wrap items-center justify-between gap-4 border border-gold/30 bg-obsidian p-6 text-ivory">
          <div className="flex items-start gap-3">
            <MessageSquarePlus className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                Phase-2 Expansion Ready · GridNest Web Solutions
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ivory/80">
                Modular architecture ready to unlock{" "}
                <span className="font-medium text-ivory">
                  Instant WhatsApp Lead Alerts (PulseChat API)
                </span>
                ,{" "}
                <span className="font-medium text-ivory">
                  Self-Service Suites &amp; Gallery CMS
                </span>
                , and{" "}
                <span className="font-medium text-ivory">
                  Automated Daily Cloud Backups
                </span>{" "}
                whenever management decides to scale.
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 border border-gold-light/40 px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] text-gold-light">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Base Plan Active</span>
          </span>
        </section>
      </main>
    </div>
  );
}
