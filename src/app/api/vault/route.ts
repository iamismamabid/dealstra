import { NextResponse } from "next/server";
import { getSessionFromCookies } from "@/lib/auth";
import { listUserLicenses, updateUserLicense } from "@/lib/backend";

export async function GET() {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }

  const licenses = await listUserLicenses(session.userId);
  return NextResponse.json({ licenses });
}

export async function PATCH(request: Request) {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      licenseId?: string;
      action?: "toggle_redeem" | "refund";
      refundReason?: string;
    };

    if (!body.licenseId || (body.action !== "toggle_redeem" && body.action !== "refund")) {
      return NextResponse.json({ error: "Invalid vault action." }, { status: 400 });
    }

    const updated = await updateUserLicense({
      userId: session.userId,
      licenseId: body.licenseId,
      action: body.action,
      refundReason: body.refundReason,
    });

    if (!updated) {
      return NextResponse.json({ error: "License not found." }, { status: 404 });
    }

    return NextResponse.json({ license: updated });
  } catch (err) {
    console.error("Vault PATCH error:", err);
    return NextResponse.json({ error: "Failed to update license." }, { status: 500 });
  }
}
