# API CONTRACTS
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Evidence paths: app/api/checkout/route.ts, app/api/webhook/route.ts, .env.local, package.json
Live verification performed: NO — all provider shapes marked ⚠️ UNVERIFIED where not confirmed by code execution

---

## Internal API Routes

### POST /api/checkout

File: app/api/checkout/route.ts
Auth: None
Rate limiting: None ❌ GAP-011
Input validation: None ❌ GAP-010

Request (from ShopClient.tsx L198–207):
```json
{
  "items": [
    {
      "name": "string",
      "description": "string",
      "price": "number (USD — client-supplied, NOT validated server-side ❌ GAP-010)",
      "quantity": "number"
    }
  ]
}
```

Note: customerEmail and metadata are destructured in the route (L14) but never sent by ShopClient. Both will be undefined. ❌ GAP-009, ❌ GAP-002.

Stripe call constructed (L18–40):
```
stripe.checkout.sessions.create({
  line_items: [{ price_data: { currency:"usd", product_data:{name,description}, unit_amount:Math.round(price*100) }, quantity }],
  mode: "payment",
  customer_email: undefined,  // ❌ GAP-009
  metadata: {},               // ❌ GAP-002
  success_url: "${NEXT_PUBLIC_SITE_URL}/shop/success?session_id={CHECKOUT_SESSION_ID}",
  cancel_url: "${NEXT_PUBLIC_SITE_URL}/shop",
  payment_intent_data: { description: "Definitely-Chosen Ministries Order" }
})
```

Response (success): `{ url: string }` — Stripe Checkout hosted URL
Response (error): `{ error: string }` with status 500

Error handling: try/catch — returns 500 with error message string.
Normalization: None. session.url used directly.
Live verification: ⚠️ UNVERIFIED — Stripe keys are test placeholders.

---

### POST /api/webhook

File: app/api/webhook/route.ts
Auth: Stripe signature verification (HMAC) ✓
Rate limiting: None

Request: Raw text body from Stripe + stripe-signature header

Events handled:
- checkout.session.completed → console.log(session.id, session.customer_email) — NO FULFILLMENT ACTION ❌ GAP-006
- payment_intent.payment_failed → console.log(intent.id)

Response (success): `{ received: true }` status 200
Response (no signature): `{ error: "No signature" }` status 400
Response (invalid signature): `{ error: message }` status 400

Error handling: Missing signature → 400. constructEvent failure → 400.
STRIPE_WEBHOOK_SECRET accessed via non-null assertion (!) — ❌ GAP-003.
Live verification: ⚠️ UNVERIFIED — webhook secret is placeholder.

---

## External Provider: Stripe

Purpose: Payment processing, checkout session creation, webhook delivery.
SDK: stripe ^23.1.0 (server), @stripe/stripe-js ^10.2.1 (client — installed but unused ❌ GAP-017)
Account ownership: ⚠️ UNVERIFIED

Endpoints called (from code):
- stripe.checkout.sessions.create() — creates hosted checkout session
- stripe.webhooks.constructEvent() — verifies webhook signature

Response shapes used:
- session.url (string) — Stripe Checkout redirect URL
- session.id (string) — logged on completion
- session.customer_email (string | null) — logged on completion
- intent.id (string) — logged on payment failure

Normalization: None. Stripe SDK types used directly.
Live verification: ⚠️ UNVERIFIED

---

## External Provider: Resend

Purpose: ⚠️ UNVERIFIED — RESEND_API_KEY present in .env.local (appears live), no SDK installed, no code usage.
Required for: Order confirmation emails, form submission notifications (M1 scope).

---

## External Provider: MailerLite

Purpose: ⚠️ UNVERIFIED — MAILER_API_KEY (MailerLite JWT) present in .env.local (appears live), no SDK installed, no code usage.
Required for: Newsletter subscription (M1 scope).

---

## External Provider: Google API

Purpose: ⚠️ UNVERIFIED — GOOGLE_API_KEY present as placeholder "YOUR_GOOGLE_API_KEY_HERE", no code usage.
Required for: Google Calendar integration (M3 scope, pending BD-010).

---

## Rule

Never implement an uncertain provider contract based only on AI recollection, old reports, or TypeScript definitions. For uncertain behavior: one controlled read-only request → capture actual response → create fixture → write contract test → implement adapter.
