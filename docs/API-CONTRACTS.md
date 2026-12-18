# API CONTRACTS
Status: UPDATED — 2025-07-15
Current SHA: 0dbcf1a
Branch: main

---

## Internal API Routes

### POST /api/checkout
File: app/api/checkout/route.ts
Auth: None | Rate limiting: None ❌ GAP-011
Input: `{ items: [{ id, name, description, price, quantity }] }`
Response: `{ url: string }` — Stripe Checkout URL
Status: IMPLEMENTED — server-side price validation enforced

---

### POST /api/webhook
File: app/api/webhook/route.ts
Auth: Stripe HMAC signature verification
Events handled:
- `checkout.session.completed` → saves order + order_items, sends confirmation email, delivers digital downloads
- `payment_intent.payment_failed` → logged
⚠️ GAP-027: Donation sessions not distinguished from product orders — no donation record created

---

### POST /api/contact
File: app/api/contact/route.ts
Input: `{ name, email, phone?, subject, message }`
Routes internally: Prayer Request → /api/prayer | Speaking → /api/speaking | else → contact_messages table
Response: `{ ok: true }`

---

### POST /api/prayer
File: app/api/prayer/route.ts
Input: `{ name, email, phone?, request }`
Action: Saves to prayer_requests (is_private: true) + operator email notification
Response: `{ ok: true }`

---

### POST /api/prayer-card
File: app/api/prayer-card/route.ts
Auth: None | Validation: Zod discriminatedUnion on deliveryMethod
Input (email): `{ deliveryMethod:"email", senderName, senderEmail, senderPhone?, recipientName, relationship, recipientEmail, prayerFocus, occasion?, whatTheyMeanToYou?, messageTheme?, personalMessage?, specialInstructions? }`
Input (sms): same but `recipientPhone` instead of `recipientEmail`
Input (mail): same but `recipientAddress, recipientCity, recipientState, recipientZip`
Action: Saves to prayer_card_requests + sends operator + sender confirmation emails
Response: `{ ok: true }`
⚠️ GAP-028: occasion, whatTheyMeanToYou, messageTheme, specialInstructions sent in email but NOT stored in DB

---

### POST /api/speaking
File: app/api/speaking/route.ts
Input: `{ name, email, phone?, organization?, eventType?, eventDate?, location?, audienceSize?, message }`
Action: Saves to speaking_inquiries + operator + requester emails
Response: `{ ok: true }`

---

### POST /api/events/register
File: app/api/events/register/route.ts
Input: `{ eventId, firstName, lastName, email, phone?, attendees, dietaryNeeds?, prayerRequest? }`
Action: Saves to event_registrations + attendee + operator emails
Response: `{ ok: true }`

---

### POST /api/newsletter
File: app/api/newsletter/route.ts
Input: `{ email }`
Action: Upserts to newsletter_subscribers + MailerLite sync (best-effort)
Response: `{ ok: true }`

---

### POST /api/devotionals/subscribe
File: app/api/devotionals/subscribe/route.ts
Input: `{ firstName, email }`
Validation: Zod — firstName min 1 max 60, email valid
Action: Upserts to devotional_subscribers (onConflict: email, ignoreDuplicates: true)
Response: `{ ok: true }`
⚠️ TODO: Add MailerLite sync (same pattern as /api/newsletter)

---

### POST /api/donate
File: app/api/donate/route.ts
Input: `{ amount: number (cents, min 100, max 1000000), note?: string }`
Validation: Zod
Action: Creates Stripe Checkout session with price_data (inline, not a saved Price object)
Success URL: `${NEXT_PUBLIC_SITE_URL}/donate?success=1`
Cancel URL: `${NEXT_PUBLIC_SITE_URL}/donate`
Response: `{ url: string }` — Stripe Checkout URL
⚠️ GAP-027: No webhook handler for donation completion — no DB record, no confirmation email

---

### POST /api/cards/request
File: app/api/cards/request/route.ts
Input: `{ yourName, yourEmail, recipientName, occasion, relationship, whatTheyMeanToYou, messageTheme?, specialInstructions? }`
Action: Saves to card_orders + operator + requester emails
Response: `{ ok: true }`
Note: This is the original greeting card request (physical card). Separate from /api/prayer-card.

---

### POST /api/testimonials
File: app/api/testimonials/route.ts
Input: `{ name, product?, quote }`
Action: Saves to testimonials (approved: false — pending moderation)
Response: `{ ok: true }`

---

### Admin Routes (all require Supabase service role auth)

| Route | Method | Purpose |
|---|---|---|
| /api/admin/cards | GET, PATCH | Card orders list + status update |
| /api/admin/events | GET | Event registrations list |
| /api/admin/products | GET, POST, PATCH | Product management |
| /api/admin/speaking | GET, PATCH | Speaking inquiries + status update |
| /api/admin/testimonials | GET, PATCH | Testimonials + approve/revoke |

---

## External Providers

### Stripe
SDK: stripe (server) — API version 2026-10-28.endive
Calls: checkout.sessions.create(), webhooks.constructEvent()
Used in: /api/checkout, /api/donate, /api/webhook

### Resend
SDK: resend
FROM: Definitely-Chosen Ministries <noreply@definitely-chosen.com>
OPERATOR: latonya@definitely-chosen.com
Functions: sendContactNotification, sendEventRegistrationNotification, sendCardOrderNotification, sendOrderConfirmation, sendPrayerRequestNotification, sendSpeakingInquiryNotification, sendPrayerCardNotification, sendDigitalDownloadEmail

### Supabase
Client types: browser (anon key), server (anon key + cookies), admin (service role — server only)
Tables: contact_messages, event_registrations, card_orders, newsletter_subscribers, orders, order_items, products, events, prayer_requests, speaking_inquiries, testimonials, devotionals, devotional_subscribers, prayer_card_requests

### MailerLite
Used in: /api/newsletter (best-effort, non-blocking)
Endpoint: https://connect.mailerlite.com/api/subscribers
⚠️ TODO: Wire to /api/devotionals/subscribe
