# GAP ANALYSIS
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Date: 2025-07-15
Cross-reference: KNOWN-GAPS.md (GAP-001 through GAP-025), USER-REQUIREMENTS.md

This document maps identified deficiencies to user requirements. It extends KNOWN-GAPS.md with requirement traceability.

---

## Critical Gaps (Blocking Production Use)

### DEFICIENCY-001 — Forms discard all submitted data
Requirements: REQ-006, REQ-012, REQ-013, REQ-014, REQ-021, REQ-024, REQ-029, REQ-044
Gap: GAP-005
Files: app/ministry/page.tsx, app/events/page.tsx, app/contact/page.tsx, NewsletterSignup.tsx
Description: All four user-facing forms call setSubmitted(true) with no API call. Users see success; operator receives nothing.
Resolution: Wire each form to a backend API route. Use Resend for transactional email. Use MailerLite for newsletter. Requires database for persistence.

### DEFICIENCY-002 — Digital products purchasable but not deliverable
Requirements: REQ-010, REQ-027, REQ-044
Gap: GAP-025
Files: data/products.ts (3 digital products), app/api/webhook/route.ts
Description: 3 Prayer CDs at $10 each are in the catalog. Stripe will process payment. No download link, no file storage, no delivery email.
Resolution: Supabase Storage for audio files; signed URL generation on checkout.session.completed; delivery email via Resend.

### DEFICIENCY-003 — No order confirmation to customer or operator
Requirements: REQ-010, REQ-011, REQ-044
Gap: GAP-006
Files: app/api/webhook/route.ts L32–35
Description: checkout.session.completed is received and verified but only logged to console.
Resolution: Implement email sending on checkout.session.completed using Resend.

### DEFICIENCY-004 — Client-controlled pricing
Requirements: REQ-010, REQ-047
Gap: GAP-010
Files: app/api/checkout/route.ts, components/shop/ShopClient.tsx
Description: Item prices are sent from the browser. Server uses whatever price the client sends.
Resolution: Look up prices server-side by product ID. Never accept client-supplied prices.

### DEFICIENCY-005 — Live credentials in .env.local
Requirements: REQ-047, REQ-048
Gap: GAP-007
Files: .env.local
Description: RESEND_API_KEY and MAILER_API_KEY appear to be live credentials. Neither is used in code.
Note: .gitignore confirmed ✓ (.env* pattern). Rotation still recommended.
Resolution: Rotate both keys. Wire or remove.

---

## High Gaps

### DEFICIENCY-006 — No database
Requirements: REQ-008, REQ-011, REQ-015, REQ-016, REQ-017, REQ-021, REQ-025, REQ-030, REQ-036, REQ-040, REQ-041, REQ-042, REQ-043, REQ-046
Gap: GAP-023
Resolution: Implement Supabase PostgreSQL. See DATABASE-ASSESSMENT.md for proposed schema.

### DEFICIENCY-007 — No authentication or authorization
Requirements: REQ-040, REQ-041, REQ-043, REQ-047, REQ-048
Gap: GAP-022 (partial)
Resolution: Implement Supabase Auth. Define roles per REQ-043.

### DEFICIENCY-008 — No admin interface
Requirements: REQ-008, REQ-011, REQ-015, REQ-017, REQ-025, REQ-030, REQ-036, REQ-037, REQ-041, REQ-042, REQ-043
Gap: GAP-022
Resolution: Build admin dashboard under /admin (protected route) after auth is established.

### DEFICIENCY-009 — No customer email collected at checkout
Requirements: REQ-010, REQ-044
Gap: GAP-009
Description: ShopClient POST body contains only items. customerEmail is undefined in the checkout route.
Resolution: Add email collection to cart drawer before checkout, or retrieve from Stripe session in webhook.

### DEFICIENCY-010 — No event detail pages
Requirements: REQ-020
Description: Events are displayed as cards on /events only. No individual event URLs.
Resolution: Implement dynamic route app/events/[id]/page.tsx.

---

## Medium Gaps

### DEFICIENCY-011 — No speaking engagement dedicated page
Requirements: REQ-028, REQ-029

### DEFICIENCY-012 — No prayer ministry dedicated page
Requirements: REQ-023, REQ-024, REQ-027

### DEFICIENCY-013 — No digital business card
Requirements: REQ-031, REQ-032, REQ-033

### DEFICIENCY-014 — Cart is ephemeral
Requirements: REQ-009 — Gap: GAP-004

### DEFICIENCY-015 — No product variants
Requirements: REQ-007, REQ-008, REQ-009 — Gap: GAP-012

### DEFICIENCY-016 — No promotional codes or shipping/tax
Requirements: REQ-009

### DEFICIENCY-017 — No sitemap, robots.txt, or structured data
Requirements: REQ-050, REQ-051 — Gaps: GAP-018, GAP-019, GAP-020

### DEFICIENCY-018 — No rate limiting on /api/checkout
Requirements: REQ-047 — Gap: GAP-011

---

## Low Gaps

### DEFICIENCY-019 — /shop absent from primary navigation — Gap: GAP-014
### DEFICIENCY-020 — stripePriceId field unused — Gap: GAP-008
### DEFICIENCY-021 — Teaching page is placeholder — Gap: GAP-021
### DEFICIENCY-022 — No analytics — Gap: GAP-015
### DEFICIENCY-023 — No media gallery — Requirements: REQ-037
### DEFICIENCY-024 — No partnerships page — Requirements: REQ-039
### DEFICIENCY-025 — No testimonial collection workflow — Requirements: REQ-036

---

## Deferred (Owner Decision Required)

### DEFICIENCY-D01 — Donation processing — Requirements: REQ-049 — pending BD-001, BD-002
### DEFICIENCY-D02 — Amazon integration — Requirements: REQ-035 — pending BD-013
### DEFICIENCY-D03 — Prayer wall — Requirements: REQ-026 — pending BD-011
### DEFICIENCY-D04 — Customer accounts — Requirements: REQ-040 — pending BD-019
### DEFICIENCY-D05 — Buy now / pay later — Requirements: REQ-010 — pending owner decision
