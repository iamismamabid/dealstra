import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getDealBySlug } from "@/data/deals";
import { getSessionFromCookies } from "@/lib/auth";
import { findUserById, mintLicensesForUser } from "@/lib/backend";
import { applySelectDiscount } from "@/lib/utils";
import { CartItem } from "@/types/deal";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      items?: CartItem[];
      isSelectMember?: boolean;
    };

    const items = Array.isArray(body.items) ? body.items : [];
    if (items.length === 0) {
      return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
    }

    const session = await getSessionFromCookies();
    const user = session ? await findUserById(session.userId) : null;
    const effectiveSelect = user ? user.isSelectMember : Boolean(body.isSelectMember);

    const validatedItems: {
      dealSlug: string;
      tierId: string;
      quantity: number;
      dealName: string;
      tierName: string;
      seats: string;
      unitPrice: number;
    }[] = [];

    for (const item of items) {
      const deal = getDealBySlug(item.dealSlug);
      const tier = deal?.tiers.find((t) => t.id === item.tierId);
      if (!deal || !tier) continue;
      const quantity = Math.max(1, Math.min(10, Number(item.quantity) || 1));
      validatedItems.push({
        dealSlug: deal.slug,
        tierId: tier.id,
        quantity,
        dealName: deal.name,
        tierName: tier.name,
        seats: tier.seats,
        unitPrice: applySelectDiscount(tier.price, effectiveSelect),
      });
    }

    if (validatedItems.length === 0) {
      return NextResponse.json({ error: "No valid deal tiers in bag." }, { status: 400 });
    }

    const stripeSecret = process.env.STRIPE_SECRET_KEY;
    if (stripeSecret) {
      const stripe = new Stripe(stripeSecret);
      const origin =
        process.env.NEXT_PUBLIC_APP_URL ||
        request.headers.get("origin") ||
        "http://localhost:3000";

      const checkoutSession = await stripe.checkout.sessions.create({
        mode: "payment",
        customer_email: user?.email,
        line_items: validatedItems.map((entry) => ({
          quantity: entry.quantity,
          price_data: {
            currency: "usd",
            unit_amount: entry.unitPrice * 100,
            product_data: {
              name: `${entry.dealName} — ${entry.tierName}`,
              description: `${entry.seats} Lifetime License · Segregated Escrow Protected`,
            },
          },
        })),
        metadata: {
          userId: user?.id ?? "",
          isSelectMember: String(effectiveSelect),
          itemsJson: JSON.stringify(
            validatedItems.map((v) => ({
              dealSlug: v.dealSlug,
              tierId: v.tierId,
              quantity: v.quantity,
            }))
          ),
        },
        success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/?checkout=cancelled`,
      });

      return NextResponse.json({
        mode: "stripe",
        url: checkoutSession.url,
      });
    }

    const licenses = await mintLicensesForUser({
      userId: user?.id,
      items: validatedItems.map((v) => ({
        dealSlug: v.dealSlug,
        tierId: v.tierId,
        quantity: v.quantity,
      })),
      isSelectMember: effectiveSelect,
    });

    return NextResponse.json({
      mode: "escrow_demo",
      licenses,
    });
  } catch (err) {
    console.error("Checkout API error:", err);
    return NextResponse.json({ error: "Unable to initiate checkout." }, { status: 500 });
  }
}
