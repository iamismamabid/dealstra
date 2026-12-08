import { NextResponse } from "next/server";
import { getSessionFromCookies } from "@/lib/auth";
import { toggleUserSelectMembership } from "@/lib/backend";

export async function POST() {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }

  const isSelectMember = await toggleUserSelectMembership(session.userId);
  return NextResponse.json({ isSelectMember });
}
