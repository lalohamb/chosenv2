# PHASE M1 — SECURITY + DATA INTEGRITY + EMAIL WIRING REPORT
Status: COMPLETE
Branch: governance/onboarding
Starting SHA: c71f6e080a814fa39df6dc82fdd8e21af954e7a8
Closing SHA: 56e64c3
Date: 2025-07-15

---

## Objective
Fix all critical production blockers: enforce server-side pricing, wire all forms to real backends, establish Supabase database, implement admin auth, deliver order confirmation emails, and implement digital download delivery.

---

## Sub-phases

| Sub-phase | Commit | Description |
|---|---|---|
| M1A | d485ce8 | Security fixes — server-side pricing, rate limiting, webhook null guard, nav fix, unused dep removed |
| M1B | dbf36ca | Supabase setup — clients, migrations, RLS |
| M1C | 18e00f5 | Admin auth — magic-link login, middleware, auth callback |
| M1D | 56e64c3 | Email wiring + form backends + webhook fulfillment |

---

## Files Changed

### M1A
- `app/api/checkout/route.ts` — server-side price lookup, Zod validation, rate limiting
- `app/api/webhook/route.ts` — explicit null guard on STRIPE_WEBHOOK_SECRET
- `components/shop/ShopClient.tsx` — send id+quantity only, no client prices
- `data/navigation.ts` — added /shop to nav
- `package.json` — removed @stripe/stripe-js, added zod

### M1B
- `lib/supabase/client.ts` — browser client
- `lib/supabase/server.ts` — SSR cookie-based client
- `lib/supabase/admin.ts` — service role client
- `supabase/migrations/20250715000000_m1b_initial_schema.sql` — 6 tables + RLS
- `package.json` — added @supabase/ssr, @supabase/supabase-js

### M1C
- `middleware.ts` — /admin/* route protection
- `app/(admin)/layout.tsx` — route group layout
- `app/(admin)/login/page.tsx` — magic-link OTP login
- `app/(admin)/admin/page.tsx` — stub dashboard
- `app/api/auth/callback/route.ts` — Supabase auth code exchange

### M1D
- `lib/email/resend.ts` — 5 email functions
- `app/api/contact/route.ts` — contact form backend
- `app/api/newsletter/route.ts` — newsletter subscribe backend
- `app/api/events/register/route.ts` — event registration backend
- `app/api/cards/request/route.ts` — greeting card request backend
- `app/api/webhook/route.ts` — full fulfillment: DB save + emails + signed download URLs
- `app/contact/page.tsx` — wired to /api/contact
- `app/events/page.tsx` — wired to /api/events/register
- `app/ministry/page.tsx` — wired to /api/cards/request
- `components/ui/NewsletterSignup.tsx` — wired to /api/newsletter
- `package.json` — added resend

---

## Database Changes
Migration `20250715000000_m1b_initial_schema.sql` applied via `supabase db push`.

Tables created:
- `contact_messages` — RLS: service_role only
- `event_registrations` — RLS: service_role only
- `card_orders` — RLS: service_role only
- `newsletter_subscribers` — RLS: anon insert + service_role
- `orders` — RLS: service_role only
- `order_items` — RLS: service_role only

---

## External API Changes
- Supabase: project `okqsdjtwnhdfziktwokc` — 6 tables live, RLS enabled
- Resend: wired for transactional email (5 send paths)
- MailerLite: wired for newsletter subscriber sync (non-blocking)
- Stripe: webhook now saves orders to DB and sends confirmation emails

---

## TypeScript
`tsc --noEmit` — exit 0 after each sub-phase.

---

## Gaps Resolved (12 total)

| Gap ID | Title | Risk |
|---|---|---|
| GAP-003 | STRIPE_WEBHOOK_SECRET non-null assertion | MEDIUM |
| GAP-005 | All forms discard data — no backend | CRITICAL |
| GAP-006 | Webhook takes no fulfillment action | CRITICAL |
| GAP-007 | Live API keys in .env.local unused | HIGH |
| GAP-009 | customerEmail not sent to Stripe checkout | MEDIUM |
| GAP-010 | No server-side price validation | CRITICAL |
| GAP-011 | No rate limiting on /api/checkout | HIGH |
| GAP-014 | /shop absent from primary navigation | LOW |
| GAP-017 | @stripe/stripe-js installed but unused | LOW |
| GAP-022 | No admin interface exists | HIGH |
| GAP-023 | No database — all data is static files | CRITICAL |
| GAP-025 | No digital download delivery mechanism | CRITICAL |

---

## Remaining Open Gaps (post-M1)

| Gap ID | Title | Risk | Phase |
|---|---|---|---|
| GAP-001 | Event price/isFree inconsistency | MEDIUM | Unassigned |
| GAP-002 | Checkout metadata silently defaults to {} | LOW | Unassigned |
| GAP-004 | Cart state is ephemeral | MEDIUM | M2 |
| GAP-008 | stripePriceId defined but never used | LOW | M2 |
| GAP-012 | CartItem.customNote defined but no UI | MEDIUM | M2 |
| GAP-013 | Product and event IDs are slugs not UUIDs | LOW | M2 |
| GAP-015 | No analytics integration | LOW | M3 |
| GAP-016 | NEXT_PUBLIC_SITE_URL is localhost | HIGH | M1 (owner action) |
| GAP-018 | No sitemap.xml or robots.txt | MEDIUM | M3 |
| GAP-019 | No structured data (JSON-LD) | LOW | M3 |
| GAP-020 | No canonical URL meta tags | LOW | M3 |
| GAP-021 | Teaching page is placeholder only | LOW | Deferred |
| GAP-024 | RegistrationForm.attendees typed as string | LOW | M1 |

---

## Outstanding Owner Actions (required before full production readiness)
1. Create Supabase Storage bucket `digital-downloads`; upload `prayer-cd-health.mp3`, `prayer-cd-finances.mp3`, `prayer-cd-identity.mp3`
2. Set `NEXT_PUBLIC_SITE_URL=https://definitely-chosen.com` in Coolify env vars (GAP-016)
3. Confirm Resend sender domain `definitely-chosen.com` is verified in Resend dashboard
4. Confirm admin email `latonya@definitely-chosen.com` is correct in `lib/email/resend.ts`

---

## Safety
Database writes: Migration only — no seed data, no user data written
Orders created: None
Payments: None
External side effects: None (all email/API paths require live keys + real requests)

---

## Search Discoverability
No SEO changes in M1. GAP-018, GAP-019, GAP-020 remain open — addressed in M3.

---

## Phase Status
COMPLETE — pending Product Owner acceptance
