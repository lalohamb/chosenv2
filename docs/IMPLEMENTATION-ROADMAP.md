# IMPLEMENTATION ROADMAP
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Date: 2025-07-15

This document provides detailed phase scope. The authoritative phase sequence and status are in DEVELOPMENT-ROADMAP.md. No phase is authorized. Owner approval required before any implementation begins.

---

## M0 — Discovery and Governance (CURRENT)
Objective: Establish verified baseline. No code changes.
Status: IN PROGRESS — documents drafted, pending owner acceptance

---

## M1 — Foundation: Security, Database, Auth, Email
Objective: Fix all critical deficiencies. Make the application safe to operate.
Dependencies: M0 accepted; Supabase account created; production domain confirmed
Complexity: HIGH

### M1A — Security Fixes (no new dependencies)
- Confirm .env.local is in .gitignore ✓ (already confirmed)
- Rotate RESEND_API_KEY and MAILER_API_KEY
- Add server-side price validation to /api/checkout (look up from data/products.ts by ID)
- Add explicit STRIPE_WEBHOOK_SECRET null guard (fix GAP-003)
- Add /shop to primary navigation (fix GAP-014)
- Set NEXT_PUBLIC_SITE_URL to production domain

### M1B — Database Setup
- Install Supabase CLI, initialize project
- Create Supabase project (owner creates account)
- Implement migrations: profiles, roles, user_roles, products, product_categories, orders, order_items, contact_messages, site_settings, audit_logs
- Seed existing static data (products, navigation)
- Enable RLS on all tables

### M1C — Authentication
- Install @supabase/ssr
- Implement Supabase Auth (email/password for admin)
- Create /admin/login route
- Add Next.js middleware to protect /admin routes
- Create initial super_admin account (owner)

### M1D — Email Wiring
- Wire contact form → POST /api/contact → Resend email to operator
- Wire newsletter signup → POST /api/newsletter → MailerLite subscription
- Wire webhook checkout.session.completed → save order to DB → send confirmation email via Resend
- Wire webhook to handle digital download delivery (signed Supabase Storage URL)

### M1E — Form Backends
- POST /api/contact — save to contact_messages, send email
- POST /api/newsletter — subscribe to MailerLite
- POST /api/events/register — save to event_registrations, send confirmation email
- POST /api/cards/request — save to card_orders + card_order_responses, notify operator

Requirements addressed: FR-006–009, FR-014, FR-016, FR-017, NFR-002, NFR-003, NFR-005, NFR-006
Gaps resolved: GAP-003, GAP-005, GAP-006, GAP-007, GAP-009, GAP-010, GAP-014, GAP-016, GAP-023 (partial), GAP-025

---

## M2 — Commerce: Products, Orders, Admin
Objective: Full e-commerce backend with admin management.
Dependencies: M1 complete
Complexity: HIGH

- Admin product management (create/edit/archive/publish, images via Supabase Storage)
- Product variants (size, color)
- Inventory tracking
- Admin order management (view, update status, process refunds)
- Promotional codes
- Shipping calculation (flat rate or configurable — pending BD-015)
- Tax display (Stripe Tax or manual)
- Cart persistence (localStorage)
- Customization note capture for customizable products
- Featured products on homepage

Requirements addressed: FR-002, FR-015, REQ-007–011
Gaps resolved: GAP-004, GAP-008, GAP-012, GAP-013, GAP-022 (partial), GAP-023 (partial)

---

## M3 — Events, Calendar, and SEO/GEO
Objective: Centralized event management system + search discoverability foundation.
Dependencies: M1 complete (can run parallel to M2)
Complexity: HIGH

- Events database (M1B includes schema)
- Admin event management (create/edit/cancel/publish)
- Individual event detail pages (/events/[id])
- Dynamic upcoming events on homepage
- Event registration backend (M1E includes basic registration)
- Capacity enforcement and deadline enforcement
- FullCalendar admin calendar view
- Google Calendar OAuth integration (export-only first; bidirectional after BD-010 resolved)
- Event confirmation and reminder emails
- app/robots.ts — exclude /api/*, /shop/success, /admin/*
- app/sitemap.ts — all approved canonical indexable URLs
- Canonical URLs on all pages
- Complete metadata on /ministry, /events, /contact, /teaching, /shop/success
- JSON-LD: Organization, LocalBusiness, Product, Event
- noindex on /shop/success
- Analytics integration

Requirements addressed: REQ-016–022, NFR-007–010, SEO-001–008, GEO-001, GEO-006
Gaps resolved: GAP-001, GAP-015, GAP-018, GAP-019, GAP-020, GAP-021, GAP-024

---

## M4 — Ministry Operations
Objective: Prayer ministry, speaking engagements, testimonials.
Dependencies: M1 complete
Complexity: MEDIUM

- Dedicated /prayer page with prayer request form and confidentiality controls
- Admin prayer request management with role-based access
- Prayer wall (if owner approves — BD-011)
- Dedicated /speaking page with full request form
- Admin speaking engagement management
- Testimonial submission form with consent
- Admin testimonial approval workflow

Requirements addressed: REQ-023–030, REQ-036

---

## M5 — Greeting Card Business
Objective: Full greeting card workflow.
Dependencies: M1 complete, M2 (payment) complete
Complexity: MEDIUM

- Dedicated greeting card section
- Admin-configurable questionnaire fields
- Full 10-step fulfillment workflow
- Admin greeting card management
- Payment integration for card orders
- Customer approval workflow

Requirements addressed: REQ-012–015

---

## M6 — Digital Engagement
Objective: Digital business card, books, media, partnerships.
Dependencies: M1 complete
Complexity: MEDIUM

- Digital business card page /card
- QR code generation and admin download
- Evaluate Dot Card / Apple Wallet / Google Wallet (BD-014)
- Books and publications page /books
- Amazon purchase links (BD-013)
- Media gallery /gallery
- YouTube integration
- Partnerships page /partners
- Customer accounts (BD-019)

Requirements addressed: REQ-031–040

---

## M7 — Production Readiness
Objective: Testing, security audit, accessibility, performance, deployment hardening.
Dependencies: All prior phases complete
Complexity: MEDIUM

- All P0 + P1 tests passing (see TEST-PLAN.md)
- WCAG 2.2 AA accessibility audit
- Core Web Vitals audit
- Security penetration testing
- Dependency vulnerability scan
- Deployment environment confirmation and hardening
- Administrative user guide (ADMIN-USER-GUIDE.md)

Requirements addressed: REQ-047, REQ-052, REQ-053, REQ-054
Gaps resolved: GAP-011, GAP-017

---

## Dependency Map

```
M0 (Governance) — BLOCKS ALL
  └── M1 (Foundation) — BLOCKS M2, M4, M5, M6
        ├── M2 (Commerce) — BLOCKS M5
        ├── M3 (Events + SEO/GEO) — parallel to M2
        ├── M4 (Ministry Operations)
        ├── M5 (Greeting Cards — also needs M2)
        └── M6 (Digital Engagement)
              └── M7 (Production Readiness — needs all)
```
