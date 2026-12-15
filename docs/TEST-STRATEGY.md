# TEST STRATEGY
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Evidence paths: package.json, docs/audit-raw/test-inventory.txt, full directory scan

---

## Current Test Coverage

Zero. No test files, no test runner, no test script in package.json.
Source: docs/audit-raw/test-inventory.txt — unit:0, integration:0, contract:0, e2e:0, regression:0

---

## Test Inventory

| Type | Files Found | Status |
|---|---|---|
| Unit | 0 | ❌ GAP |
| Integration | 0 | ❌ GAP |
| Contract | 0 | ❌ GAP |
| E2E | 0 | ❌ GAP |
| Regression | 0 | ❌ GAP |

No test runner configured. No testing library in dependencies or devDependencies.

---

## External Provider Contract Tests

| Provider | Contract Tests | Notes |
|---|---|---|
| Stripe (checkout) | None ❌ | No test for session creation, price validation, or error handling |
| Stripe (webhook) | None ❌ | No test for signature verification or event handling |
| Resend | None ❌ | Not integrated; no tests |
| MailerLite | None ❌ | Not integrated; no tests |

---

## Critical Workflow Coverage

| Workflow | E2E Coverage | Notes |
|---|---|---|
| Shop → Cart → Checkout → Stripe redirect | None ❌ | Most critical revenue path |
| Stripe webhook → order fulfillment | None ❌ | Webhook handler untested |
| Server-side price validation | None ❌ | Critical security path (GAP-010) |
| Digital download delivery | None ❌ | Feature does not exist (GAP-025) |
| Contact form submission | None ❌ | Form also broken (GAP-005) |
| Event registration | None ❌ | Form also broken (GAP-005) |
| Greeting card request | None ❌ | Form also broken (GAP-005) |
| Newsletter signup | None ❌ | Form also broken (GAP-005) |

---

## Proposed Testing Stack (per REQ-045 preferred stack)

| Type | Tool | Phase |
|---|---|---|
| Unit / Integration | Vitest | M1 |
| Component | React Testing Library | M1 |
| E2E | Playwright | M1 |
| API contract | Vitest + MSW | M1 |
| Stripe webhook | Stripe CLI | M1 |
| Accessibility | axe-core / Playwright axe | M3 |
| Performance | Lighthouse CI | M3 |

---

## Verification Layers (per operating template Section 13)

| Layer | Covers | Status |
|---|---|---|
| STATIC | TypeScript (strict:true ✓), lint (eslint configured ✓) | PARTIAL — no build run |
| UNIT | Business logic, validation, calculations | NOT RUN |
| INTEGRATION | Database, service boundaries, API handlers | NOT RUN |
| CONTRACT | External API fixtures, response normalization | NOT RUN |
| REGRESSION | Previously discovered bugs | NOT RUN |
| E2E | Real user workflows | NOT RUN |
| LIVE CONTROLLED | External provider verification | NOT RUN |
| OPERATOR UX | Human interaction | NOT RUN |
| SEO | Rendering, metadata, canonicals, robots, sitemaps, structured data | NOT RUN |
| GEO | Public content retrievability, entity consistency, crawler policy | NOT RUN |

NOT RUN is not PASS. No test result is claimed at this baseline.

---

## Priority Tests for M1

T-001: POST /api/checkout with client-supplied price → server uses server-side price (GAP-010)
T-002: POST /api/checkout with unknown product ID → 400 response
T-003: POST /api/webhook with invalid signature → 400 response
T-004: POST /api/webhook checkout.session.completed → order saved to DB + confirmation email sent
T-005: Digital product purchase → customer receives download link → link works → link expires (GAP-025)
T-006: Contact form submission → data saved to DB + operator email sent (GAP-005)
T-007: Event registration submission → data saved to DB + confirmation email sent (GAP-005)
T-008: Newsletter signup → subscriber added to MailerLite (GAP-005)

All P0 tests must pass before any production deployment.
