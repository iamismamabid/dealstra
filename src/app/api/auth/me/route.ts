import { NextResponse } from "next/server";
import { getSessionFromCookies } from "@/lib/auth";
import { findUserById, getBackendCapabilities } from "@/lib/backend";

export async function GET() {
  const session = await getSessionFromCookies();
  const capabilities = getBackendCapabilities();

  if (!session) {
    return NextResponse.json({ user: null, capabilities });
  }

  const user = await findUserById(session.userId);
  return NextResponse.json({ user, capabilities });
}
