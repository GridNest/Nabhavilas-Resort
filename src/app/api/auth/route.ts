import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  getAdminCredentials,
  getSessionTokenValue,
  isAdminAuthenticated,
  verifyAdminCredentials,
} from "@/lib/auth";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      mode?: "demo" | "credentials";
      email?: string;
      password?: string;
    };

    if (body.mode === "demo") {
      const response = NextResponse.json({
        authenticated: true,
        email: getAdminCredentials().email,
      });
      response.cookies.set(ADMIN_COOKIE_NAME, getSessionTokenValue(), {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 8,
      });
      return response;
    }

    const email = body.email || "";
    const password = body.password || "";
    if (!verifyAdminCredentials(email, password)) {
      return NextResponse.json(
        { error: "Invalid administrator email or password." },
        { status: 401 }
      );
    }

    const response = NextResponse.json({ authenticated: true, email });
    response.cookies.set(ADMIN_COOKIE_NAME, getSessionTokenValue(), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 8,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Login failed." }, { status: 400 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.delete(ADMIN_COOKIE_NAME);
  return response;
}
