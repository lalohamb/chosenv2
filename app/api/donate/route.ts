import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2026-10-28.endive" });

const Schema = z.object({
  amount: z.number().int().min(100).max(1000000), // cents, $1–$10,000
  note: z.string().max(300).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const parsed = Schema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    const { amount, note } = parsed.data;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: amount,
            product_data: {
              name: "Donation — Definitely-Chosen Ministries",
              description: note || "Thank you for sowing into this ministry.",
            },
          },
        },
      ],
      success_url: `${siteUrl}/donate?success=1`,
      cancel_url: `${siteUrl}/donate`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
