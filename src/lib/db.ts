import { promises as fs } from "node:fs";
import path from "node:path";
import type {
  BookingSettings,
  Inquiry,
  InquiryStatus,
  InquiryType,
} from "./types";

interface StoreState {
  settings: BookingSettings;
  inquiries: Inquiry[];
}

const DATA_FILE_PATH = path.join(process.cwd(), "data", "nabhavilas-store.json");

const DEFAULT_STATE: StoreState = {
  settings: {
    bookingEngineUrl: "",
    bookingButtonLabel: "Book Now",
    passQueryParams: true,
    notificationEmail:
      process.env.NOTIFICATION_EMAIL || "reservations@nabhavilas.com",
    reservationPhone: "+91 734 250 8900",
    whatsappConciergeNumber: "+91 98260 50890",
    updatedAt: "2026-12-24T12:00:00.000Z",
  },
  inquiries: [
    {
      id: "inq-101",
      referenceCode: "NBV-2026-1041",
      type: "wedding_banquet",
      fullName: "Rajeshwar Singhania & Family",
      email: "singhania.events@example.com",
      phone: "+91 98201 44510",
      checkIn: "2027-02-14",
      checkOut: "2027-02-17",
      guestsCount: "420 Guests · Full Palace Buyout",
      suiteOrVenuePreference: "Swarna Bagh Palace Lawn + Darbar-e-Nabha",
      message:
        "Looking to host a 3-day royal destination wedding in Ujjain with 45 rooms, sangeet dinner at Darbar Hall, and morning pheras facing the palace courtyard.",
      status: "proposal_sent",
      staffNotes:
        "Shared heritage wedding deck & curated Malwa menu tasting dates.",
      emailAlertSentTo: "reservations@nabhavilas.com",
      emailAlertPreview: {
        subject: "[New Wedding Lead] Rajeshwar Singhania & Family — 420 Guests",
        sentAt: "2026-12-23T14:30:00.000Z",
        channel: "Email (Active)",
      },
      createdAt: "2026-12-23T14:30:00.000Z",
      updatedAt: "2026-12-24T09:15:00.000Z",
    },
    {
      id: "inq-102",
      referenceCode: "NBV-2026-1042",
      type: "stay",
      fullName: "Dr. Ananya & Vikramaditya Rao",
      email: "ananya.rao@example.com",
      phone: "+91 99002 78112",
      checkIn: "2027-01-10",
      checkOut: "2027-01-13",
      guestsCount: "2 Adults",
      suiteOrVenuePreference: "Suryavanshi Courtyard Pool Villa",
      message:
        "Visiting Ujjain for Shri Mahakaleshwar Bhasma Aarti darshan. Would appreciate dawn temple transfer and pure sattvik breakfast in-villa.",
      status: "new",
      staffNotes: "Priority VIP darshan concierge follow-up scheduled.",
      emailAlertSentTo: "reservations@nabhavilas.com",
      emailAlertPreview: {
        subject:
          "[New Stay Inquiry] Dr. Ananya & Vikramaditya Rao — Suryavanshi Pool Villa",
        sentAt: "2026-12-24T10:12:00.000Z",
        channel: "Email (Active)",
      },
      createdAt: "2026-12-24T10:12:00.000Z",
      updatedAt: "2026-12-24T10:12:00.000Z",
    },
    {
      id: "inq-103",
      referenceCode: "NBV-2026-1043",
      type: "corporate",
      fullName: "Siddharth Malhotra (Indore Infra Group)",
      email: "s.malhotra@example.com",
      phone: "+91 98260 11294",
      checkIn: "2027-01-22",
      checkOut: "2027-01-24",
      guestsCount: "38 Executives",
      suiteOrVenuePreference: "Mantrana Executive Boardroom + 20 Suites",
      message:
        "Annual leadership board offsite near Indore/Ujjain. Require boardroom AV setup, gala courtyard dinner at Swarna Mahal, and airport transfers.",
      status: "contacted",
      staffNotes: "Spoke with executive assistant; awaiting final rooming list.",
      emailAlertSentTo: "reservations@nabhavilas.com",
      emailAlertPreview: {
        subject:
          "[New Corporate Lead] Siddharth Malhotra — 38 Executives Offsite",
        sentAt: "2026-12-24T15:45:00.000Z",
        channel: "Email (Active)",
      },
      createdAt: "2026-12-24T15:45:00.000Z",
      updatedAt: "2026-12-24T16:10:00.000Z",
    },
  ],
};

declare global {
  var __nabhavilasMemoryStore: StoreState | undefined;
}

function cloneDefault(): StoreState {
  return JSON.parse(JSON.stringify(DEFAULT_STATE)) as StoreState;
}

async function readStore(): Promise<StoreState> {
  if (globalThis.__nabhavilasMemoryStore) {
    return globalThis.__nabhavilasMemoryStore;
  }

  try {
    const raw = await fs.readFile(DATA_FILE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as StoreState;
    globalThis.__nabhavilasMemoryStore = parsed;
    return parsed;
  } catch {
    const initial = cloneDefault();
    globalThis.__nabhavilasMemoryStore = initial;
    await persistStore(initial);
    return initial;
  }
}

async function persistStore(state: StoreState): Promise<void> {
  globalThis.__nabhavilasMemoryStore = state;
  try {
    await fs.mkdir(path.dirname(DATA_FILE_PATH), { recursive: true });
    await fs.writeFile(DATA_FILE_PATH, JSON.stringify(state, null, 2), "utf-8");
  } catch {
    // Gracefully stays in memory if running on a read-only filesystem.
  }
}

export function getDatabaseMode(): "mongodb-configured" | "local-json-demo" {
  return process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0
    ? "mongodb-configured"
    : "local-json-demo";
}

export async function getBookingSettings(): Promise<BookingSettings> {
  const store = await readStore();
  return store.settings;
}

export async function updateBookingSettings(
  updates: Partial<BookingSettings>
): Promise<BookingSettings> {
  const store = await readStore();
  const nextSettings: BookingSettings = {
    ...store.settings,
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  await persistStore({
    ...store,
    settings: nextSettings,
  });
  return nextSettings;
}

export async function listInquiries(): Promise<Inquiry[]> {
  const store = await readStore();
  return [...store.inquiries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export interface CreateInquiryInput {
  type: InquiryType;
  fullName: string;
  email: string;
  phone: string;
  checkIn?: string;
  checkOut?: string;
  guestsCount?: string;
  suiteOrVenuePreference?: string;
  message: string;
}

const TYPE_LABEL_MAP: Record<InquiryType, string> = {
  stay: "Stay Inquiry",
  wedding_banquet: "Wedding / Banquet Lead",
  dining: "Dining / Table Reservation",
  corporate: "Corporate Retreat",
  general: "Concierge Inquiry",
};

export async function createInquiry(
  input: CreateInquiryInput
): Promise<Inquiry> {
  const store = await readStore();
  const now = new Date().toISOString();
  const serial = 1041 + store.inquiries.length + 1;
  const referenceCode = `NBV-${new Date().getFullYear()}-${serial}`;

  const subjectPrefix = TYPE_LABEL_MAP[input.type] || "New Inquiry";
  const detailHint = input.suiteOrVenuePreference
    ? ` — ${input.suiteOrVenuePreference}`
    : "";

  const newInquiry: Inquiry = {
    id: `inq-${Date.now()}`,
    referenceCode,
    type: input.type,
    fullName: input.fullName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    checkIn: input.checkIn?.trim() || undefined,
    checkOut: input.checkOut?.trim() || undefined,
    guestsCount: input.guestsCount?.trim() || undefined,
    suiteOrVenuePreference: input.suiteOrVenuePreference?.trim() || undefined,
    message: input.message.trim(),
    status: "new",
    staffNotes: "",
    emailAlertSentTo: store.settings.notificationEmail,
    emailAlertPreview: {
      subject: `[${subjectPrefix}] ${input.fullName.trim()}${detailHint}`,
      sentAt: now,
      channel: "Email (Active)",
    },
    createdAt: now,
    updatedAt: now,
  };

  await persistStore({
    ...store,
    inquiries: [newInquiry, ...store.inquiries],
  });

  return newInquiry;
}

export async function updateInquiry(
  id: string,
  updates: { status?: InquiryStatus; staffNotes?: string }
): Promise<Inquiry | null> {
  const store = await readStore();
  const index = store.inquiries.findIndex((item) => item.id === id);
  if (index === -1) return null;

  const current = store.inquiries[index];
  const updated: Inquiry = {
    ...current,
    ...(updates.status ? { status: updates.status } : {}),
    ...(typeof updates.staffNotes === "string"
      ? { staffNotes: updates.staffNotes }
      : {}),
    updatedAt: new Date().toISOString(),
  };

  const nextInquiries = [...store.inquiries];
  nextInquiries[index] = updated;
  await persistStore({
    ...store,
    inquiries: nextInquiries,
  });

  return updated;
}

export async function deleteInquiry(id: string): Promise<boolean> {
  const store = await readStore();
  const nextInquiries = store.inquiries.filter((item) => item.id !== id);
  if (nextInquiries.length === store.inquiries.length) return false;

  await persistStore({
    ...store,
    inquiries: nextInquiries,
  });
  return true;
}
