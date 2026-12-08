import { NextResponse } from "next/server";
import Stripe from "stripe";
import { mintLicensesForUser } from "@/lib/backend";
import { CartItem } from "@/types/deal";

export async function POST(request: Request) {
  const stripeSecret = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripeSecret || !webhookSecret) {
    return NextResponse.json({ error: "Stripe webhook not configured." }, { status: 400 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature header." }, { status: 400 });
  }

  try {
    const stripe = new Stripe(stripeSecret);
    const rawBody = await request.text();
    const event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const meta = session.metadata ?? {};
      const items = meta.itemsJson ? (JSON.parse(meta.itemsJson) as CartItem[]) : [];

      if (meta.userId && items.length > 0) {
        await mintLicensesForUser({
          userId: meta.userId,
          items,
          isSelectMember: meta.isSelectMember === "true",
          stripeSessionId: session.id,
        });
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Stripe webhook error:", err);
    return NextResponse.json({ error: "Webhook verification failed." }, { status: 400 });
  }
}
