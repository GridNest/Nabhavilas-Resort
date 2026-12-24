import React from "react";
import { ResortExperience } from "@/components/ResortExperience";
import { getBookingSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const settings = await getBookingSettings();
  return <ResortExperience initialSettings={settings} />;
}
