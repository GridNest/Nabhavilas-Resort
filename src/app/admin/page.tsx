import React from "react";
import { AdminDashboard } from "@/components/AdminDashboard";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  getBookingSettings,
  getDatabaseMode,
  listInquiries,
} from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [authenticated, settings, inquiries] = await Promise.all([
    isAdminAuthenticated(),
    getBookingSettings(),
    listInquiries(),
  ]);

  return (
    <AdminDashboard
      initialAuthenticated={authenticated}
      initialInquiries={authenticated ? inquiries : []}
      initialSettings={settings}
      databaseMode={getDatabaseMode()}
    />
  );
}
