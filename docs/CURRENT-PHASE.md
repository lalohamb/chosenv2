# CURRENT PHASE
Phase ID/title: M1 — Security + Data Integrity + Email Wiring
Status: IN PROGRESS — M1A authorized and started
Owner authorization reference and date: PO authorized M1 2025-07-15
Roadmap revision: DEVELOPMENT-ROADMAP.md (approved 2025-07-15)
Starting branch/SHA: governance/onboarding / c71f6e080a814fa39df6dc82fdd8e21af954e7a8

---

## Scope
Objective: Fix all five critical production blockers. Wire all forms to real backends. Enforce server-side pricing. Deliver order confirmation emails. Establish Supabase, auth, and digital download delivery.

Requirement IDs: FR-006, FR-007, FR-008, FR-009, FR-014, FR-016, FR-017, NFR-002, NFR-003, NFR-005, NFR-006
Gap IDs: GAP-003, GAP-005, GAP-006, GAP-007, GAP-009, GAP-010, GAP-011, GAP-014, GAP-016, GAP-017, GAP-024, GAP-025
Architecture invariants: Stripe keys server-side only; prices looked up server-side never from client; UNKNOWN remains UNKNOWN
Allowed files:
- app/api/checkout/route.ts
- app/api/webhook/route.ts
- app/api/contact/route.ts (new)
- app/api/newsletter/route.ts (new)
- app/api/events/register/route.ts (new)
- app/api/cards/request/route.ts (new)
- app/api/downloads/[token]/route.ts (new)
- app/(admin)/login/page.tsx (new)
- middleware.ts (new)
- lib/supabase/client.ts, server.ts, admin.ts (new)
- lib/email/resend.ts + templates/ (new)
- lib/validations/ (new)
- supabase/migrations/ (new)
- data/navigation.ts
- app/contact/page.tsx
- app/events/page.tsx
- app/ministry/page.tsx
- components/ui/NewsletterSignup.tsx
- package.json
Exclusions: All other pages, components, data files; no UI redesign; no admin dashboard beyond login; no SEO changes
SEO/GEO impact: None in M1A; /admin/* will need noindex in M3
STOP conditions: Change to files outside allowed list; destructive migration; live Stripe transaction; deployment without authorization; scope conflict with architecture contract

---

## Implementation Steps

### M1A — Security fixes (no new dependencies — IN PROGRESS)
1. -> Add server-side price validation + Zod to app/api/checkout/route.ts (GAP-010)
2. -> Fix STRIPE_WEBHOOK_SECRET null guard in app/api/webhook/route.ts (GAP-003)
3. -> Add /shop to data/navigation.ts (GAP-014)
4. -> Remove @stripe/stripe-js from package.json (GAP-017)
5. -> Add rate limiting to app/api/checkout/route.ts (GAP-011)

### M1B — Supabase setup (COMPLETE)
6. -> Install @supabase/ssr, @supabase/supabase-js
7. -> Create lib/supabase/client.ts, server.ts, admin.ts
8. -> Write and apply migrations (contact_messages, event_registrations, card_orders, orders, order_items, newsletter_subscribers)
9. -> Enable RLS on all tables (service_role policy + anon insert on newsletter_subscribers)

### M1C — Auth (COMPLETE)
10. -> Create app/(admin)/login/page.tsx (magic-link OTP via Supabase Auth)
11. -> Add middleware.ts protecting /admin/* (redirect unauthenticated to /admin/login)
12. -> Create app/api/auth/callback/route.ts (exchange code for session)
13. -> Create app/(admin)/admin/page.tsx (stub dashboard, server-side auth check)

### M1D — Email wiring + form backends (depends on M1B; keys rotated)
12. Install resend SDK
13. Create lib/email/resend.ts + templates
14. Wire all four form API routes
15. Wire webhook fulfillment + digital download delivery
16. Wire form components to API routes
17. Run P0 tests (T-001 through T-008)
18. Git checkpoint + push

---

## Recovery Checkpoint
Last verified step: M1C step 13 complete
Changed files: middleware.ts, app/(admin)/layout.tsx, app/(admin)/login/page.tsx, app/(admin)/admin/page.tsx, app/api/auth/callback/route.ts
Last command/results: tsc --noEmit — exit 0
Remaining steps: M1D (email wiring + form backends; Resend/MailerLite keys must be rotated first)
Blockers: M1D blocked until owner rotates Resend and MailerLite keys
Next safe action: Owner rotates keys → update .env.local → begin M1D
Report path: docs/reports/PHASE-M1-REPORT.md (pending)
Last updated: 2025-07-15
