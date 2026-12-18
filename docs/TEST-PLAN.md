# TEST PLAN
Status: UPDATED — 2025-07-15
Current SHA: 0dbcf1a
Branch: main

---

## Current Test Coverage
Zero automated tests. No test runner configured. All testing is manual walkthrough.

---

## Proposed Testing Stack

| Type | Tool | Phase |
|---|---|---|
| Unit / Integration | Vitest | M8 |
| Component | React Testing Library | M8 |
| E2E | Playwright | M8 |
| Stripe webhook | Stripe CLI | M8 |
| Accessibility | axe-core / Playwright axe | M8 |
| Performance | Lighthouse CI | M8 |

---

## P0 — Must pass before any production deployment

**T-001** — Checkout price validation
Scenario: POST /api/checkout with tampered price
Expected: Server uses catalog price; Stripe session reflects correct amount

**T-002** — Checkout end-to-end
Scenario: Add product → checkout → complete Stripe test payment → /shop/success
Expected: Order in DB; confirmation email sent

**T-003** — Webhook signature verification
Scenario: POST /api/webhook with invalid signature
Expected: 400; no action

**T-004** — Webhook fulfillment
Scenario: Stripe CLI trigger checkout.session.completed
Expected: Order in DB; confirmation email sent

**T-005** — Digital download delivery
Scenario: Purchase digital product → verify download link email → link works → link expires
Expected: Email received; download succeeds; expired link returns 403

**T-006** — Form submission persistence
Scenario: Submit contact, event registration, prayer card request, devotional subscribe, donation
Expected: Data in DB; operator notification sent

**T-007** — Admin route protection
Scenario: Unauthenticated request to /admin/*
Expected: Redirect to /admin/login

**T-008** — Donation Stripe flow
Scenario: Select $25 → submit → Stripe test payment → return to /donate?success=1
Expected: Success state shown; donation in DB (M7); confirmation email (M7)

---

## P1 — New Page Manual Walkthrough

**T-009 — /devotionals subscribe**
- Enter first name + email → submit
- Verify: success state shown; record in devotional_subscribers table
- Verify: duplicate email → no error shown (upsert)

**T-010 — /prayer-card — email delivery**
- Select Email → fill all fields → submit
- Verify: success state; record in prayer_card_requests; operator email received; sender confirmation received

**T-011 — /prayer-card — SMS delivery**
- Select SMS → fill all fields → submit
- Verify: recipientPhone required; success state; operator email shows SMS delivery

**T-012 — /prayer-card — mail delivery**
- Select Mail → fill all address fields → submit
- Verify: all address fields required; success state; operator email shows full mailing address

**T-013 — /donate preset amount**
- Click $50 → submit → Stripe test payment → return
- Verify: success state shown; Stripe session amount = $5000 cents

**T-014 — /donate custom amount**
- Enter $75 custom → submit → Stripe test payment → return
- Verify: Stripe session amount = $7500 cents

**T-015 — /donate minimum amount**
- Enter $0 → submit
- Verify: error shown; no Stripe session created

**T-016 — /about profile photo**
- Verify: photo renders on desktop and mobile
- Verify: face not cropped on mobile (object-top)

**T-017 — /ministry service cards**
- Verify: all 6 cards render with icon, tag, title, gold desc, divider, detail
- Verify: Custom Prayer Requests → links to /prayer-card
- Verify: Speaking → links to /contact
- Verify: Prayer Shawls → links to /shop

**T-018 — Header desktop**
- Verify: logo centered; nav split left/right
- Verify: gold top line visible
- Verify: transparent at top; glass blur on scroll
- Verify: Give pill links to /donate
- Verify: active page has gold underline

**T-019 — Header mobile**
- Verify: hamburger visible; desktop nav hidden
- Verify: tap hamburger → full-screen overlay opens
- Verify: links stagger in
- Verify: tap link → overlay closes; navigates
- Verify: Escape key closes overlay
- Verify: Give/Donate button present

**T-020 — Footer**
- Verify: 4 columns on desktop; stacks on mobile
- Verify: all 4 social icons present and linked
- Verify: all nav links work

---

## P2 — Pre-launch (M8)

**T-021** — WCAG 2.2 AA audit — zero critical/serious violations
**T-022** — Core Web Vitals — LCP < 2.5s, CLS < 0.1, INP < 200ms mobile
**T-023** — npm audit — no HIGH/CRITICAL unresolved
**T-024** — Rate limiting — 429 after threshold on /api/checkout, /api/donate
**T-025** — Stripe live keys — full checkout flow in production mode
**T-026** — All Supabase migrations applied to production DB
**T-027** — Digital download files in Supabase Storage — purchase → download works

---

## Test Environment Requirements

- Stripe test mode keys
- Stripe CLI for webhook testing
- Supabase project (separate test project recommended)
- Resend API key (test/sandbox)
- MailerLite test list
- Production-equivalent environment for M8 testing
