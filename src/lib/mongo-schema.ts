/**
 * Production MongoDB Schema Blueprint for The Nabhavilas (Ujjain).
 *
 * Notice:
 * - Structured leads, status notes, and PMS redirect settings live in MongoDB (~1 KB per lead).
 * - Heavy images/videos are NEVER stored inside MongoDB (served from /public/images or Cloudinary CDN URLs),
 *   so MongoDB Atlas Free Tier (512 MB) comfortably supports years of resort operations.
 */

export const MONGO_COLLECTIONS = {
  INQUIRIES: "nabhavilas_inquiries",
  SETTINGS: "nabhavilas_settings",
  // Future paid Phase-2 CMS collections:
  // SUITES_CMS: "nabhavilas_suites",
  // GALLERY_CMS: "nabhavilas_gallery",
} as const;

export const INQUIRY_VALIDATION_RULES = {
  maxNameLength: 100,
  maxMessageLength: 2000,
  allowedTypes: ["stay", "wedding_banquet", "dining", "corporate", "general"] as const,
  allowedStatuses: [
    "new",
    "contacted",
    "proposal_sent",
    "confirmed",
    "archived",
  ] as const,
};
