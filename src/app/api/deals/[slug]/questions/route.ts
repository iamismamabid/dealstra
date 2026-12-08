import { NextResponse } from "next/server";
import { getDealBySlug } from "@/data/deals";
import { getSessionFromCookies } from "@/lib/auth";
import { createDealQuestionRecord, listDealQuestions } from "@/lib/backend";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const deal = getDealBySlug(slug);
  if (!deal) {
    return NextResponse.json({ error: "Deal not found." }, { status: 404 });
  }

  const questions = await listDealQuestions(slug);
  return NextResponse.json({ questions });
}

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const deal = getDealBySlug(slug);
  if (!deal) {
    return NextResponse.json({ error: "Deal not found." }, { status: 404 });
  }

  try {
    const session = await getSessionFromCookies();
    const body = (await request.json()) as {
      author?: string;
      role?: string;
      question?: string;
    };

    if (!body.question?.trim()) {
      return NextResponse.json({ error: "Question cannot be empty." }, { status: 400 });
    }

    const created = await createDealQuestionRecord({
      slug,
      userId: session?.userId,
      author: body.author || session?.name || "Verified Member",
      role: body.role || "Dealstra Buyer",
      question: body.question,
    });

    return NextResponse.json({ question: created }, { status: 201 });
  } catch (err) {
    console.error("Create question error:", err);
    return NextResponse.json({ error: "Unable to post question." }, { status: 500 });
  }
}
