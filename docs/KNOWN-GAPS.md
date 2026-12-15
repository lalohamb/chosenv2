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
| GAP-001 | Event price/isFree inconsistency | MEDIUM | OPEN | Unassigned | ARCHITECTURE-CONTRACT, DOMAIN-MODEL |
| GAP-002 | Checkout metadata silently defaults to {} | LOW | OPEN | Unassigned | ARCHITECTURE-CONTRACT, API-CONTRACTS |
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
| GAP-024 | RegistrationForm.attendees typed as string | LOW | OPEN | M1 | DOMAIN-MODEL |
| GAP-025 | No digital download delivery mechanism | CRITICAL | RESOLVED | M1D | PRODUCT-REQUIREMENTS |

---

## GAP-005 — All forms discard data
- Discovery: 2025-07-15, M0 audit, SHA 97cfac7
- Classification: confirmed missing requirement
- Observed: app/ministry/page.tsx, app/events/page.tsx, app/contact/page.tsx, NewsletterSignup.tsx — all call setSubmitted(true) with no API call
- Expected: Data transmitted to backend API route, saved, and operator notified
- Risk: CRITICAL — users receive false success confirmation; operator receives nothing
- Dependencies: GAP-023 (database needed for persistence), GAP-007 (keys need wiring)
- Requirement links: FR-006, FR-007, FR-008, FR-009
- Proposed resolution: Wire each form to a backend API route using Resend (transactional) and MailerLite (newsletter)
- Phase: M1
- Acceptance criteria: Each form submission results in operator email notification AND data saved to database; user receives confirmation
- Status: OPEN

## GAP-006 — Webhook takes no fulfillment action
- Discovery: 2025-07-15, M0 audit, SHA 97cfac7
- Classification: confirmed missing requirement
- Observed: app/api/webhook/route.ts L32–35 — checkout.session.completed handler is console.log only
- Expected: Order saved to database; confirmation email sent to customer; operator notified
- Risk: CRITICAL — customers receive no confirmation; operator has no automated order notification
- Dependencies: GAP-023 (database), GAP-025 (digital delivery)
- Requirement links: FR-014
- Proposed resolution: Implement email sending on checkout.session.completed via Resend; save order to database
- Phase: M1
- Acceptance criteria: Completed order → order record in DB → customer confirmation email → operator notification
- Status: OPEN

## GAP-007 — Live API keys in .env.local unused
- Discovery: 2025-07-15, M0 audit, SHA 97cfac7
- Classification: security risk
- Observed: .env.local — RESEND_API_KEY (re_4iPq3AXU_...) and MAILER_API_KEY (MailerLite JWT) appear to be live credentials; neither used in code
- Risk: HIGH — .env.local is covered by .gitignore (.env* pattern) ✓ but keys are unused and should be rotated if exposure is suspected
- Proposed resolution: Confirm .gitignore coverage (confirmed ✓); rotate keys if exposure suspected; wire or remove
- Phase: M1
- Status: OPEN

## GAP-010 — No server-side price validation (CRITICAL)
- Discovery: 2025-07-15, M0 audit, SHA 97cfac7
- Classification: security defect
- Observed: app/api/checkout/route.ts L27 — Math.round(item.price * 100) uses client-supplied price directly
- Expected: Server looks up price from authoritative source (data/products.ts or database) by product ID
- Risk: CRITICAL — malicious client can set price:0.01 for any product; Stripe will charge whatever the client sends
- Requirement links: FR-016, NFR-006
- Proposed resolution: Validate items against server-side product catalog; reject unknown IDs; use server-side prices only
- Phase: M1
- Acceptance criteria: POST /api/checkout with tampered price → Stripe session uses server-side price; unknown product ID → 400
- Status: OPEN

## GAP-023 — No database
- Discovery: 2025-07-15, M0 audit, SHA 97cfac7
- Classification: confirmed missing requirement
- Observed: No database client in package.json; all data is static TypeScript files
- Risk: CRITICAL — no persistence for orders, registrations, card requests, newsletter subscribers, or any dynamic entity
- Dependencies: Blocks GAP-005, GAP-006, GAP-022, GAP-025 resolution
- Proposed resolution: Implement Supabase PostgreSQL (preferred per v1.0 requirements REQ-045)
- Phase: M2
- Acceptance criteria: Database operational with migrations; RLS enabled; existing static data seeded
- Status: OPEN

## GAP-025 — No digital download delivery
- Discovery: 2025-07-15, M0 audit, SHA 97cfac7
- Classification: confirmed missing requirement (revenue risk)
- Observed: 3 digital products (Prayer CDs, $10 each) in catalog; purchasable via Stripe; no download delivery path exists
- Risk: CRITICAL — customers can pay and receive nothing
- Dependencies: GAP-006 (webhook), GAP-023 (database for order record), file storage needed
- Requirement links: FR-017
- Proposed resolution: Supabase Storage for audio files; signed URL generation on checkout.session.completed; delivery email via Resend
- Phase: M1 (delivery mechanism) / M2 (file upload admin)
- Acceptance criteria: Digital product purchase → customer receives download link email → link works → link expires
- Status: OPEN

---

## Lifecycle
OPEN → ASSESSED → PLANNED → APPROVED → IN PROGRESS → VERIFICATION → RESOLVED
Alternative states: BLOCKED, DEFERRED, ACCEPTED RISK, REOPENED
All gaps above are OPEN at this baseline. No gaps are resolved. Owner acceptance required before any gap moves to RESOLVED.
