# KNOWN GAPS
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Reviewed: 2025-07-15

Gaps are confirmed violations or risks with supporting evidence, not architectural preferences. Unknowns are not automatically defects.

---

## Register

| Gap ID | Title | Risk | Status | Phase | Documents |
|---|---|---|---|---|---|
| GAP-001 | Event price/isFree inconsistency | MEDIUM | RESOLVED | M5C | ARCHITECTURE-CONTRACT, DOMAIN-MODEL |
| GAP-002 | Checkout metadata silently defaults to {} | LOW | RESOLVED | M5C | ARCHITECTURE-CONTRACT, API-CONTRACTS |
| GAP-003 | STRIPE_WEBHOOK_SECRET non-null assertion | MEDIUM | RESOLVED | M1A | ARCHITECTURE-CONTRACT |
| GAP-004 | Cart state is ephemeral (no persistence) | MEDIUM | RESOLVED | M2B | ARCHITECTURE-CONTRACT, DOMAIN-MODEL |
| GAP-005 | All forms discard data — no backend | CRITICAL | RESOLVED | M1D | ARCHITECTURE-CONTRACT, PRODUCT-REQUIREMENTS |
| GAP-006 | Webhook takes no fulfillment action | CRITICAL | RESOLVED | M1D | ARCHITECTURE-CONTRACT, API-CONTRACTS |
| GAP-007 | Live API keys in .env.local unused | HIGH | RESOLVED | M1D | ARCHITECTURE-CONTRACT |
| GAP-008 | stripePriceId defined but never used | LOW | DEFERRED | M7 | DOMAIN-MODEL, API-CONTRACTS |
| GAP-009 | customerEmail not sent to Stripe checkout | MEDIUM | RESOLVED | M1D | API-CONTRACTS |
| GAP-010 | No server-side price validation on /api/checkout | CRITICAL | RESOLVED | M1A | ARCHITECTURE-CONTRACT, PRODUCT-REQUIREMENTS |
| GAP-011 | No rate limiting on /api/checkout | HIGH | RESOLVED | M1A | ARCHITECTURE-CONTRACT, PRODUCT-REQUIREMENTS |
| GAP-012 | CartItem.customNote defined but no UI | MEDIUM | RESOLVED | M2C | DOMAIN-MODEL, PRODUCT-REQUIREMENTS |
| GAP-013 | Product and event IDs are slugs not UUIDs | LOW | OPEN | M2 | DOMAIN-MODEL |
| GAP-014 | /shop absent from primary navigation | LOW | RESOLVED | M1A | DOMAIN-MODEL |
| GAP-015 | No analytics integration | LOW | OPEN | M3 | BUSINESS-CHARTER |
| GAP-016 | NEXT_PUBLIC_SITE_URL is localhost | HIGH | OPEN | M1 | ARCHITECTURE-CONTRACT |
| GAP-017 | @stripe/stripe-js installed but unused | LOW | RESOLVED | M1A | API-CONTRACTS |
| GAP-018 | No sitemap.xml or robots.txt | MEDIUM | RESOLVED | M3A | SEO-STRATEGY |
| GAP-019 | No structured data (JSON-LD) | LOW | RESOLVED | M3C | SEO-STRATEGY, GEO-STRATEGY |
| GAP-020 | No canonical URL meta tags | LOW | RESOLVED | M3C | SEO-STRATEGY |
| GAP-021 | Teaching page is placeholder only | LOW | OPEN | Deferred | PRODUCT-REQUIREMENTS |
| GAP-022 | No admin interface exists | HIGH | RESOLVED | M1C | PRODUCT-REQUIREMENTS |
| GAP-023 | No database — all data is static files | CRITICAL | RESOLVED | M1B | ARCHITECTURE-CONTRACT |
| GAP-024 | RegistrationForm.attendees typed as string | LOW | RESOLVED | M5C | DOMAIN-MODEL |
| GAP-025 | No digital download delivery mechanism | CRITICAL | RESOLVED | M1D | PRODUCT-REQUIREMENTS |

---

## GAP-005 — All forms discard data
- Discovery: 2025-07-15, M0 audit, SHA 97cfac7
- Classification: confirmed missing requirement
- Observed: app/ministry/page.tsx, app/events/page.tsx, app/contact/page.tsx, NewsletterSignup.tsx — all called setSubmitted(true) with no API call
- Resolution: All four forms wired to backend API routes (M1D). Contact routes prayer/speaking subjects to dedicated endpoints.
- Phase: M1
- Status: RESOLVED

## GAP-006 — Webhook takes no fulfillment action
- Discovery: 2025-07-15, M0 audit, SHA 97cfac7
- Classification: confirmed missing requirement
- Observed: app/api/webhook/route.ts — checkout.session.completed handler was console.log only
- Resolution: Full fulfillment implemented (M1D) — saves orders + order_items, sends confirmation email, generates signed Supabase Storage URLs for digital products.
- Phase: M1
- Status: RESOLVED

## GAP-007 — Live API keys in .env.local unused
- Discovery: 2025-07-15, M0 audit, SHA 97cfac7
- Classification: security risk
- Observed: .env.local — RESEND_API_KEY and MAILER_API_KEY were live credentials, not wired in code
- Resolution: Both keys wired (M1D). .gitignore confirmed ✓. Rotation recommended if exposure suspected.
- Phase: M1
- Status: RESOLVED

## GAP-010 — No server-side price validation
- Discovery: 2025-07-15, M0 audit, SHA 97cfac7
- Classification: security defect
- Observed: /api/checkout used client-supplied price directly
- Resolution: Server-side price lookup by product ID implemented (M1A). Unknown IDs return 400.
- Phase: M1
- Status: RESOLVED

## GAP-023 — No database
- Discovery: 2025-07-15, M0 audit, SHA 97cfac7
- Classification: confirmed missing requirement
- Observed: No database client; all data was static TypeScript files
- Resolution: Supabase PostgreSQL implemented (M1B). 3 migrations applied. 6 tables + RLS. Products/events seeded (M2). Prayer/speaking/testimonials tables added (M4).
- Phase: M1
- Status: RESOLVED

## GAP-025 — No digital download delivery
- Discovery: 2025-07-15, M0 audit, SHA 97cfac7
- Classification: confirmed missing requirement (revenue risk)
- Observed: 3 digital products (Prayer CDs, $10 each) purchasable via Stripe; no download delivery path
- Resolution: Webhook generates signed Supabase Storage URLs on checkout.session.completed and emails them via Resend (M1D). Bucket `digital-downloads` must be created by owner; files must be uploaded as prayer-cd-health.mp3, prayer-cd-finances.mp3, prayer-cd-identity.mp3.
- Phase: M1
- Status: RESOLVED (owner action required: create bucket + upload files)

---

## Lifecycle
OPEN → ASSESSED → PLANNED → APPROVED → IN PROGRESS → VERIFICATION → RESOLVED
Alternative states: BLOCKED, DEFERRED, ACCEPTED RISK, REOPENED
All gaps above are OPEN at this baseline. No gaps are resolved. Owner acceptance required before any gap moves to RESOLVED.
