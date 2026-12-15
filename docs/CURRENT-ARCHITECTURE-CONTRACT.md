# CURRENT ARCHITECTURE CONTRACT
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Evidence paths: app/api/checkout/route.ts, app/api/webhook/route.ts, data/products.ts, data/events.ts, components/shop/ShopClient.tsx, app/ministry/page.tsx, app/events/page.tsx, app/contact/page.tsx, components/ui/NewsletterSignup.tsx, .env.local, next.config.ts, app/globals.css

---

## Authority

When conflicts exist, authority is:
1. This document (CURRENT-ARCHITECTURE-CONTRACT.md)
2. Current production code
3. Current passing tests
4. Live-verified external provider behavior
5. Current ADRs
6. Historical reports

Historical reports in reports/ do not override this contract.

---

## System Ownership

Application owns:
- Public UI and routing (Next.js App Router)
- Static product catalog (data/products.ts — 14 products)
- Static event data (data/events.ts — 2 events)
- Static testimonials (data/testimonials.ts — 6 records)
- Static navigation (data/navigation.ts)
- Stripe checkout session creation logic

External provider owns:
- Payment processing and payment records (Stripe)
- Checkout session state (Stripe)
- Webhook event delivery (Stripe)

Not owned by anyone at this baseline (gaps):
- Order persistence — ❌ GAP-023 (no database)
- Event registrations — ❌ GAP-005 (discarded)
- Greeting card requests — ❌ GAP-005 (discarded)
- Contact messages — ❌ GAP-005 (discarded)
- Newsletter subscribers — ❌ GAP-005 (discarded)

---

## Identity Model

No user identity system exists. No authentication, no sessions, no user accounts.
- Customers are identified to Stripe by email passed as `customerEmail` (app/api/checkout/route.ts L14)
- `customerEmail` is currently undefined — ShopClient does not send it (❌ GAP-009)
- The application does not store or reference any user identifier
- ⚠️ UNVERIFIED: whether Stripe creates a Customer object or uses guest checkout

Never use external provider identity (Stripe customer ID) as an internal application identifier.

---

## Data Ownership

| Entity | Authoritative Source | Persistence |
|---|---|---|
| Products | data/products.ts (static TypeScript) | Deploy-time only |
| Events | data/events.ts (static TypeScript) | Deploy-time only |
| Testimonials | data/testimonials.ts (static TypeScript) | Deploy-time only |
| Navigation | data/navigation.ts (static TypeScript) | Deploy-time only |
| Orders | Stripe only | Stripe dashboard only |
| Event registrations | ❌ GAP — discarded on submit | None |
| Card requests | ❌ GAP — discarded on submit | None |
| Contact messages | ❌ GAP — discarded on submit | None |
| Newsletter emails | ❌ GAP — discarded on submit | None |

---

## Persistence Rules

Nothing is immutable in the application layer — there is no database.
Product prices are defined in data/products.ts and passed to Stripe at checkout via price_data (dynamic).
No audit log exists. No order history stored by the application.

---

## API Boundaries

| Boundary | File | Purpose |
|---|---|---|
| POST /api/checkout | app/api/checkout/route.ts | Creates Stripe Checkout Session; returns redirect URL |
| POST /api/webhook | app/api/webhook/route.ts | Receives Stripe webhook events; verifies signature; logs only |

No other internal API routes exist. All other form submissions are client-side only with no network call.

---

## Unknown Data Semantics

UNKNOWN must remain UNKNOWN. Missing data must never automatically become 0, false, true, available, or active unless an authoritative source establishes that value.

❌ GAP-001: data/events.ts — quarterly-gathering-q1-2026 has isFree:false and price:0. EventCard renders "Free Event" when price===0 regardless of isFree. Intent is ambiguous.

❌ GAP-002: app/api/checkout/route.ts L22 — metadata:metadata||{} silently defaults to {}. ShopClient never sends metadata.

❌ GAP-003: app/api/webhook/route.ts L23 — STRIPE_WEBHOOK_SECRET! non-null assertion. If absent, constructEvent throws with potentially exposing error.

❌ GAP-004: ShopClient.tsx — cart is React useState only. Page refresh destroys cart.

---

## Pricing Rules

Prices are defined in data/products.ts as USD number literals.
At checkout: Math.round(item.price * 100) produces Stripe unit_amount in cents.
❌ GAP-010 (CRITICAL): Prices are client-supplied and used directly. No server-side lookup. A malicious client can set any price.
The stripePriceId field on every Product is defined but never used — ❌ GAP-008.
Price changes require a code deployment (no admin interface, no database).

---

## Security Rules

Authentication: None. No auth layer exists.
Authorization: None. All routes are publicly accessible.

Secret handling (OBSERVED):
- STRIPE_SECRET_KEY: server-side only via getStripe() ✓
- STRIPE_WEBHOOK_SECRET: server-side only; non-null assertion risk ❌ GAP-003
- RESEND_API_KEY: present in .env.local, not used in code ❌ GAP-007
- MAILER_API_KEY: present in .env.local (appears live JWT), not used ❌ GAP-007
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: present but unused; @stripe/stripe-js installed but unused ❌ GAP-017
- STRIPE_API_KEY: duplicate placeholder — confusing ❌
- NEXT_PUBLIC_SITE_URL: http://localhost:3000 — must be production domain ❌ GAP-016
- .env.local is covered by .gitignore (.env* pattern) ✓

Unprotected routes: ALL routes are unprotected.
/api/checkout: no rate limiting ❌ GAP-011, no CSRF protection, no input validation ❌ GAP-010
/api/webhook: protected by Stripe signature verification only ✓

---

## External Provider Rules

Provider responses must be normalized at the integration boundary. Application code should not depend unnecessarily on provider response shapes.

| Provider | Purpose | Normalization |
|---|---|---|
| Stripe | Payment processing, checkout, webhooks | Responses used raw; no normalization boundary |
| Resend | ⚠️ UNVERIFIED — key present, no code usage | N/A |
| MailerLite | ⚠️ UNVERIFIED — key present, no code usage | N/A |
| Google API | Placeholder key only, no code usage | N/A |

---

## Failure Rules

| Scenario | Behavior |
|---|---|
| STRIPE_SECRET_KEY missing | getStripe() throws; /api/checkout returns 500 |
| Stripe session creation fails | Caught; returns 500 with error message |
| STRIPE_WEBHOOK_SECRET missing | Non-null assertion; constructEvent throws; returns 400 |
| Stripe signature invalid | Returns 400 |
| Client checkout fetch fails | alert() shown to user — ❌ exposes raw error |
| Any form submission | Always shows success — no actual transmission ❌ GAP-005 |

Fail closed: webhook signature failure returns 400 ✓
Fail open: all four form types silently succeed regardless of transmission ❌ GAP-005

---

## Historical Data

None. No audit records, no order history, no immutable snapshots in the application layer.

---

## Search Discoverability Invariants

Approved public routes: all routes (no auth exists)
Private/authenticated route protections: none (no auth exists)
Rendering: Next.js App Router — RSC for most pages; "use client" for shop, events, ministry, contact
Canonical URL policy: not established — ❌ GAP-020
Sitemap: not present — ❌ GAP-018
Robots: not present — ❌ GAP-018 (default: all crawlers allowed including /api/ routes)
Structured data: not present — ❌ GAP-019
Analytics: not present — ❌ GAP-015
/shop/success: publicly indexable with no noindex — ❌

SEO-STRATEGY.md and GEO-STRATEGY.md govern implementation within this contract.
No search optimization may weaken authentication or expose private data.
Conflicts require STOP and Product Owner approval.

---

## AI Change Control

Before making code changes:
1. Read this contract.
2. State scope.
3. State files expected to change.
4. Identify applicable invariants.
5. Do not expand scope.
6. UNKNOWN remains UNKNOWN.
7. Provider behavior must not be invented.
8. STOP when requested work conflicts with this contract.
9. Never declare completion while requirements remain incomplete.
10. STOP before changing indexability, canonical URLs, crawler access, redirects, structured data, or analytics policy outside approved scope.
