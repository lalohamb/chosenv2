# TEST PLAN
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Date: 2025-07-15

---

## Current Test Coverage

Zero. No test files, no test runner, no test script in package.json. See TEST-STRATEGY.md for full inventory.

---

## Proposed Testing Stack

| Type | Tool | Phase |
|---|---|---|
| Unit / Integration | Vitest | M1 |
| Component | React Testing Library | M1 |
| E2E | Playwright | M1 |
| API contract | Vitest + MSW | M1 |
| Stripe webhook | Stripe CLI | M1 |
| Accessibility | axe-core / Playwright axe | M7 |
| Security | OWASP ZAP (manual) | M7 |
| Performance | Lighthouse CI | M7 |

---

## P0 — Must pass before any production deployment

**T-001 — Checkout price validation**
Scenario: POST /api/checkout with client-supplied price differing from server-side price
Expected: Server uses server-side price; Stripe session reflects correct amount
Evidence required: Test output showing correct price in Stripe session

**T-002 — Checkout with valid cart**
Scenario: Add product → checkout → complete Stripe test payment → verify /shop/success
Expected: Order saved to database; confirmation email sent
Evidence required: Database record + email delivery log

**T-003 — Webhook signature verification**
Scenario: POST /api/webhook with invalid signature
Expected: 400 response; no action taken
Evidence required: Test output

**T-004 — Webhook fulfillment on checkout.session.completed**
Scenario: Trigger checkout.session.completed via Stripe CLI
Expected: Order saved to DB; confirmation email sent
Evidence required: Database record + email delivery log

**T-005 — Digital download delivery**
Scenario: Purchase digital product → verify download link received → verify link works → verify link expires
Evidence required: Email with link; successful download; expired link returns 403

**T-006 — Form submission persistence**
Scenario: Submit contact form, event registration, greeting card request
Expected: Data saved to database; operator notification sent
Evidence required: Database records + email delivery

**T-007 — Admin route protection**
Scenario: Unauthenticated request to /admin/*
Expected: Redirect to /admin/login
Evidence required: Test output

**T-008 — RBAC enforcement**
Scenario: store_manager attempts to access prayer_requests
Expected: 403 / empty result set
Evidence required: Test output

---

## P1 — Test before phase completion

**T-009** — Newsletter subscription → subscriber added to MailerLite
**T-010** — Event capacity enforcement → registration rejected when full
**T-011** — Event registration deadline enforcement → registration rejected after deadline
**T-012** — Cart persistence → items preserved after page refresh
**T-013** — Product admin CRUD → product visible on /shop without code deployment
**T-014** — Google Calendar export → event appears in Google Calendar after publish

---

## P2 — Test before M7 sign-off

**T-015** — WCAG 2.2 AA audit (axe-core + manual) — zero critical/serious violations
**T-016** — Core Web Vitals (Lighthouse CI) — LCP < 2.5s, CLS < 0.1, INP < 200ms on mobile
**T-017** — Dependency vulnerability scan (npm audit) — no HIGH/CRITICAL unresolved
**T-018** — Rate limiting — 429 responses after threshold on /api/checkout

---

## Test Environment Requirements

- Stripe test mode keys (separate from production)
- Stripe CLI for webhook testing
- Supabase test project (separate from production)
- Resend test/sandbox mode
- MailerLite test list
- Production-equivalent environment for M7 testing

---

## Regression Policy

- All P0 tests must pass before any production deployment
- All P0 and P1 tests must pass before M7 sign-off
- Failed tests block deployment — no exceptions without owner approval
- Test results recorded in REQUIREMENTS-TRACEABILITY-MATRIX.md
