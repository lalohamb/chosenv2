# DOMAIN MODEL
Status: UPDATED — 2025-07-15
Current SHA: 0dbcf1a
Branch: main

---

## Entity Relationship

```
Product (DB + static file)
  └──< CartItem (ephemeral browser state)
         └──> StripeCheckoutSession (Stripe-owned)
                └──> Order (DB)
                       └──< OrderItem (DB)

MinistryEvent (DB + static file)
  └──< EventRegistration (DB)

Devotional (DB — static in page, GAP-026)
DevotionalSubscriber (DB)

PrayerCardRequest (DB)
PrayerRequest (DB)
SpeakingInquiry (DB)
CardOrder (DB)

Testimonial (DB — seeded from static)
NewsletterSubscriber (DB)
Donation (Stripe-owned — ⚠️ GAP-027: not yet in DB)
```

---

## Product

Defined in: data/products.ts + supabase products table
14 products across 5 lines: Chosen, Chosen Woman, Chosen Disciples, Books, Prayer CD Series
Categories: apparel, spiritual, book, digital
⚠️ GAP-008: stripePriceId defined but unused — Stripe uses price_data (inline) at checkout
⚠️ GAP-013: IDs are string slugs, not UUIDs

---

## CartItem (ephemeral)

Extends Product + quantity + customNote
Owned by: Browser (React useState)
Persistence: None — destroyed on page refresh ❌ GAP-004

---

## MinistryEvent

Defined in: data/events.ts + supabase events table
2 seeded events. Fields: id, title, subtitle, date, time, location, address, description, isFree, price, capacity, stripePriceId, active

---

## EventRegistration

Table: event_registrations
Fields: id, event_id, event_title, first_name, last_name, email, phone, attendees, dietary_needs, prayer_request, created_at
RLS: service role only

---

## Order + OrderItem

Table: orders, order_items
Created by: /api/webhook on checkout.session.completed
Fields (orders): id, stripe_session_id, customer_email, amount_total, currency, status, created_at
Fields (order_items): id, order_id, product_id, product_name, quantity, unit_price, category

---

## Devotional

Table: devotionals
Fields: id (uuid), title, scripture, body, published_at, created_at
RLS: public read, service role write
⚠️ GAP-026: Page currently uses static hardcoded data — not fetching from this table yet
⚠️ GAP-031: No admin UI to create/edit/publish devotionals

---

## DevotionalSubscriber

Table: devotional_subscribers
Fields: id (uuid), first_name, email (unique), created_at
RLS: anon insert, service role read
Collected via: /devotionals subscribe form → /api/devotionals/subscribe
⚠️ GAP-031: No admin UI to view subscribers
⚠️ TODO: MailerLite sync not yet wired

---

## PrayerCardRequest

Table: prayer_card_requests
Fields: id, sender_name, sender_email, sender_phone, recipient_name, relationship, delivery_method (email|sms|mail), recipient_email, recipient_phone, recipient_address, recipient_city, recipient_state, recipient_zip, prayer_focus, personal_message, status, created_at
RLS: anon insert, service role read
⚠️ GAP-028: 4 fields collected in form but NOT in DB — occasion, what_they_mean_to_you, message_theme, special_instructions
⚠️ GAP-031: No admin UI to view/manage prayer card requests

---

## PrayerRequest

Table: prayer_requests
Fields: id, name, email, phone, request, is_private (default true), created_at
RLS: service role only
Collected via: /contact (subject = "Prayer Request") → /api/prayer

---

## SpeakingInquiry

Table: speaking_inquiries
Fields: id, name, email, phone, organization, event_type, event_date, location, audience_size, message, status (default 'new'), created_at
RLS: service role only

---

## CardOrder

Table: card_orders
Fields: id, your_name, your_email, recipient_name, occasion, relationship, what_they_mean, message_theme, special_instructions, status (default 'pending'), created_at
RLS: service role only
Note: This is the original physical greeting card. Separate from PrayerCardRequest.

---

## Testimonial

Table: testimonials
Fields: id, name, product, quote, approved (default false), created_at
RLS: anon insert, service role read/approve
6 seeded testimonials (approved: true)

---

## NewsletterSubscriber

Table: newsletter_subscribers
Fields: id, email (unique), source (default 'website'), created_at
RLS: anon insert, service role read

---

## Donation

Owned by: Stripe (Checkout Session)
⚠️ GAP-027: No donations table in DB — completed donations not recorded
⚠️ GAP-027: No webhook handler case for donation sessions
Fields needed (future): id, stripe_session_id, customer_email, amount, note, created_at

---

## NavItem

Defined in: data/navigation.ts
Current items: Home, About, Ministry, Prayer Request, Teaching, Devotionals, Events, Resources, Shop, Contact
Note: "Prayer Card" renamed to "Prayer Request" in M6

---

## Header / Navigation

SiteHeader: Split nav — left half / centered logo / right half + Give CTA pill
MobileNavigation: Full-screen overlay with staggered Cormorant serif links
SiteFooter: 4-column — brand+socials / Home+Ministry+Teaching / PrayerCard+Devotionals+Resources / About+Events+Shop+Donate+Contact
