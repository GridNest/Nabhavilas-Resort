import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "nabhavilas_admin_session";
const DEMO_SESSION_VALUE = "nabhavilas_demo_authenticated_v1";

export function getAdminCredentials() {
  return {
    email: process.env.ADMIN_EMAIL || "admin@nabhavilas.com",
    password: process.env.ADMIN_PASSWORD || "Nabhavilas@2026",
  };
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const creds = getAdminCredentials();
  return (
    email.trim().toLowerCase() === creds.email.toLowerCase() &&
    password === creds.password
  );
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return token === DEMO_SESSION_VALUE;
}

export function getSessionTokenValue(): string {
  return DEMO_SESSION_VALUE;
}
