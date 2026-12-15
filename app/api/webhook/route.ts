import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { adminClient } from "@/lib/supabase/admin";
import { sendOrderConfirmation, sendDigitalDownloadEmail } from "@/lib/email/resend";
import { products } from "@/data/products";

function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not configured");
  return new Stripe(key);
}

function getWebhookSecret(): string {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) throw new Error("STRIPE_WEBHOOK_SECRET is not configured");
  return secret;
}

const productMap = new Map(products.map((p) => [p.id, p]));

async function handleCheckoutCompleted(
  stripe: Stripe,
  session: Stripe.Checkout.Session
) {
  // Fetch line items from Stripe (authoritative)
  const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
    expand: ["data.price.product"],
  });

  // Persist order
  const { data: order, error: orderError } = await adminClient
    .from("orders")
    .insert({
      stripe_session_id: session.id,
      customer_email: session.customer_email ?? null,
      amount_total: session.amount_total ?? 0,
      currency: session.currency ?? "usd",
      status: "paid",
    })
    .select("id")
    .single();

  if (orderError) throw orderError;

  // Persist order items — match by product name back to our catalog
  const itemsForEmail: { name: string; quantity: number; unitPrice: number }[] = [];
  const digitalItems: { name: string; productId: string }[] = [];

  for (const li of lineItems.data) {
    const stripeProduct = li.price?.product as Stripe.Product | undefined;
    const productName = stripeProduct?.name ?? "Unknown";
    const quantity = li.quantity ?? 1;
    const unitPrice = li.price?.unit_amount ?? 0;

    // Find matching catalog product by name to get category
    const catalogProduct = [...productMap.values()].find(
      (p) => p.name === productName
    );

    await adminClient.from("order_items").insert({
      order_id: order.id,
      product_id: catalogProduct?.id ?? "unknown",
      product_name: productName,
      quantity,
      unit_price: unitPrice,
      category: catalogProduct?.category ?? "unknown",
    });

    itemsForEmail.push({ name: productName, quantity, unitPrice });

    if (catalogProduct?.category === "digital") {
      digitalItems.push({ name: productName, productId: catalogProduct.id });
    }
  }

  const customerEmail = session.customer_email;
  if (!customerEmail) return;

  // Send order confirmation
  await sendOrderConfirmation({
    customerEmail,
    sessionId: session.id,
    amountTotal: session.amount_total ?? 0,
    items: itemsForEmail,
  });

  // Send digital download links if applicable
  if (digitalItems.length > 0) {
    const downloadItems: { name: string; downloadUrl: string }[] = [];

    for (const item of digitalItems) {
      // Generate signed URL from Supabase Storage (24h expiry)
      // Files must be uploaded to storage bucket "digital-downloads" with path = productId
      const { data: signedData } = await adminClient.storage
        .from("digital-downloads")
        .createSignedUrl(`${item.productId}.mp3`, 60 * 60 * 24);

      if (signedData?.signedUrl) {
        downloadItems.push({ name: item.name, downloadUrl: signedData.signedUrl });
      }
    }

    if (downloadItems.length > 0) {
      await sendDigitalDownloadEmail({ customerEmail, items: downloadItems });
    }
  }
}

export async function POST(req: NextRequest) {
  let stripe: Stripe;
  let webhookSecret: string;

  try {
    stripe = getStripe();
    webhookSecret = getWebhookSecret();
  } catch (err) {
    const message = err instanceof Error ? err.message : "Configuration error";
    return NextResponse.json({ error: message }, { status: 500 });
  }

  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Webhook error";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutCompleted(stripe, session);
        break;
      }
      case "payment_intent.payment_failed": {
        const intent = event.data.object as Stripe.PaymentIntent;
        console.error("Payment failed:", intent.id);
        break;
      }
    }
  } catch (err) {
    // Log but return 200 — Stripe will retry on 5xx
    console.error("Webhook handler error:", err);
  }

  return NextResponse.json({ received: true });
}
