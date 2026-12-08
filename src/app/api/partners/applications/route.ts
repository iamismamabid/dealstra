import { NextResponse } from "next/server";
import { getSessionFromCookies } from "@/lib/auth";
import {
  createPartnerApplicationRecord,
  listPartnerApplications,
} from "@/lib/backend";
import { DealCategory } from "@/types/deal";

export async function GET() {
  const session = await getSessionFromCookies();
  const applications = await listPartnerApplications(session?.userId);
  return NextResponse.json({ applications });
}

export async function POST(request: Request) {
  try {
    const session = await getSessionFromCookies();
    const body = (await request.json()) as {
      productName?: string;
      websiteUrl?: string;
      category?: DealCategory;
      currentMrr?: string;
      proposedTierPrice?: number;
      allocationCap?: number;
      supportSla?: string;
      compliance?: string[];
      founderName?: string;
      founderEmail?: string;
    };

    if (!body.productName?.trim() || !body.founderEmail?.trim()) {
      return NextResponse.json(
        { error: "Product name and founder work email are required." },
        { status: 400 }
      );
    }

    const created = await createPartnerApplicationRecord(
      {
        productName: body.productName.trim(),
        websiteUrl: body.websiteUrl?.trim() || "https://example.com",
        category: body.category ?? "AI & Automation",
        currentMrr: body.currentMrr ?? "$25k–$100k MRR",
        proposedTierPrice: Number(body.proposedTierPrice) || 79,
        allocationCap: Number(body.allocationCap) || 600,
        supportSla: body.supportSla ?? "< 4 business hours",
        compliance: Array.isArray(body.compliance) ? body.compliance : [],
        founderName: body.founderName?.trim() || "Founder",
        founderEmail: body.founderEmail.trim(),
      },
      session?.userId
    );

    return NextResponse.json({ application: created }, { status: 201 });
  } catch (err) {
    console.error("Partner submission error:", err);
    return NextResponse.json({ error: "Unable to submit application." }, { status: 500 });
  }
}
