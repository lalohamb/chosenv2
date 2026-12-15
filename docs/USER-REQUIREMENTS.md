# USER REQUIREMENTS
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Source: Definitely Chosen — User Requirements Analysis and Implementation v1.0.md
Date: 2025-07-15

Each requirement is assigned a status based on M0 assessment. No requirement is marked Implemented without verification evidence.

---

## REQ-001 — Brand Identity
Status: PARTIAL — purple/gold/near-black palette implemented. Burnt orange, lilac, peacock blue referenced in 100.md but not in CSS. public/branding/ directory exists but is empty.

## REQ-002 — Responsive Design
Status: PARTIAL — Tailwind responsive classes used throughout. Mobile navigation exists. Full mobile audit not performed.

## REQ-003 — Navigation
Status: PARTIAL — flat nav with 7 items. No dropdowns. /shop missing from primary nav (GAP-014).

## REQ-004 — Homepage
Status: PARTIAL — hero, testimonials, newsletter present. Featured products, upcoming events, speaking info, prayer access, featured books NOT on homepage.

## REQ-005 — About Page
Status: PARTIAL — biography and ministry-at-a-glance card present. No photographs of Minister Taylor. No formal vision statement section.

## REQ-006 — Contact Page
Status: PARTIAL — form UI with subject categorization and social links. Phone present. No backend (GAP-005). No admin management.

## REQ-007 — Online Storefront
Status: PARTIAL — 14 products, 4 categories. Categories hardcoded. Missing: leggings, jackets, ties, lipstick. No admin configurability (GAP-022, GAP-023).

## REQ-008 — Product Management
Status: NOT IMPLEMENTED — no admin interface, no database, no image upload, no variants, no inventory (GAP-022, GAP-023).

## REQ-009 — Shopping Cart
Status: PARTIAL — add/modify/remove/pricing implemented. No promo codes, no shipping, no tax.

## REQ-010 — Checkout and Payment Processing
Status: PARTIAL — Stripe Checkout session creation works. Webhook signature verification works. No order confirmation email (GAP-006). No refund management. No duplicate prevention. Client-controlled pricing (GAP-010).

## REQ-011 — Order Management
Status: NOT IMPLEMENTED (GAP-022, GAP-023).

## REQ-012 — Greeting Card Module
Status: PARTIAL — request form on /ministry. Not a dedicated module. Categories not configurable. No payment.

## REQ-013 — Customer Questionnaire
Status: PARTIAL — collects 7 fields. Missing: age group, scripture, colors, artwork, delivery date, physical/digital preference. Not admin-configurable (GAP-022).

## REQ-014 — Greeting Card Fulfillment
Status: NOT IMPLEMENTED — only partial questionnaire and submit (data discarded) exist (GAP-005).

## REQ-015 — Greeting Card Administration
Status: NOT IMPLEMENTED (GAP-022).

## REQ-016 — Centralized Event Management
Status: NOT IMPLEMENTED — events are a static TypeScript array (GAP-023).

## REQ-017 — Administrative Calendar
Status: NOT IMPLEMENTED (GAP-022, GAP-023).

## REQ-018 — Google Calendar Integration
Status: NOT IMPLEMENTED — GOOGLE_API_KEY placeholder only.

## REQ-019 — Upcoming Events Component
Status: PARTIAL — static events displayed. No dynamic retrieval, no images, no past-event filtering, no featured flag, no cancellation indicator.

## REQ-020 — Event Detail Pages
Status: NOT IMPLEMENTED — no individual event URLs.

## REQ-021 — Event Registration
Status: PARTIAL — registration modal UI exists. No backend, no confirmation email, no capacity enforcement (GAP-005).

## REQ-022 — Conferences and Special Events
Status: NOT IMPLEMENTED as a managed system. Two static events exist.

## REQ-023 — Prayer Ministry Page
Status: PARTIAL — prayer ministry is one of 6 service cards on /ministry. No dedicated page.

## REQ-024 — Prayer Request Submission
Status: NOT IMPLEMENTED as standalone. Contact form has "Prayer Request" subject option only.

## REQ-025 — Prayer Request Administration
Status: NOT IMPLEMENTED (GAP-022).

## REQ-026 — Prayer Wall
Status: NOT IMPLEMENTED. Owner approval required (BD-011).

## REQ-027 — Prayer Resources
Status: PARTIAL — prayer CDs in shop. No dedicated prayer resources section with audio/video.

## REQ-028 — Speaking Engagement Page
Status: PARTIAL — referenced on /events and /contact. No dedicated page with biography, topics, videos, testimonials.

## REQ-029 — Speaking Engagement Request Form
Status: PARTIAL — contact form collects name, email, phone, subject, message. Missing: organization name, event name, date, location, type, expected attendance, topic, honorarium.

## REQ-030 — Speaking Engagement Administration
Status: NOT IMPLEMENTED (GAP-022).

## REQ-031 — Digital Business Card
Status: NOT IMPLEMENTED — no /card route.

## REQ-032 — QR Code Functionality
Status: NOT IMPLEMENTED.

## REQ-033 — External Digital Card Integrations
Status: NOT IMPLEMENTED. Existing external service status ⚠️ UNVERIFIED (BD-014).

## REQ-034 — Books and Publications
Status: PARTIAL — /resources shows 1 book from data/products.ts. Two "coming soon" placeholders. No cover images, no publication dates, no book-signing event links.

## REQ-035 — Amazon Integration
Status: NOT IMPLEMENTED. Owner decision required (BD-013).

## REQ-036 — Testimonials
Status: PARTIAL — 6 static testimonials on homepage. No collection form, no approval workflow, no admin management (GAP-022).

## REQ-037 — Media Gallery
Status: NOT IMPLEMENTED.

## REQ-038 — Social Media Integration
Status: PARTIAL — Facebook and Instagram links present. No YouTube. No content embeds. Not admin-configurable.

## REQ-039 — Partnerships
Status: NOT IMPLEMENTED.

## REQ-040 — Customer Accounts
Status: NOT IMPLEMENTED (GAP-022, GAP-023). Owner decision required (BD-019).

## REQ-041 — Centralized Administration Dashboard
Status: NOT IMPLEMENTED (GAP-022).

## REQ-042 — Dashboard Reporting
Status: NOT IMPLEMENTED (GAP-022, GAP-023).

## REQ-043 — Role-Based Access Control
Status: NOT IMPLEMENTED — no auth, no roles, no permissions (GAP-022).

## REQ-044 — Automated Communications
Status: NOT IMPLEMENTED — no email sending in any code path (GAP-005, GAP-006).

## REQ-045 — Application Architecture
Status: PARTIAL — Next.js App Router ✓, TypeScript ✓, React ✓, Tailwind CSS ✓, Stripe ✓. Missing: shadcn/ui, Supabase, Zod, React Hook Form, FullCalendar, Google Calendar API, n8n.

## REQ-046 — Database Architecture
Status: NOT APPLICABLE — no database exists (GAP-023). Full schema design required.

## REQ-047 — Application Security
Status: PARTIAL — webhook signature verification ✓, server-side Stripe key handling ✓. Missing: auth, RBAC, RLS, input validation (GAP-010), rate limiting (GAP-011), bot protection, session management, audit logging.

## REQ-048 — Privacy
Status: PARTIAL — no NEXT_PUBLIC_ exposure of secrets ✓. Missing: all other privacy controls. No privacy notice page.

## REQ-049 — Financial Separation
Status: DEFERRED — owner decision required (BD-001, BD-002).

## REQ-050 — Search Engine Optimization
Status: PARTIAL — some page metadata present, OG on root layout only. Missing: canonical URLs (GAP-020), sitemap (GAP-018), robots.txt (GAP-018), structured data (GAP-019).

## REQ-051 — Generative Engine Optimization
Status: PARTIAL — content exists in prose. No structured data (GAP-019). No AI crawler policy.

## REQ-052 — Performance
Status: ⚠️ UNVERIFIED — next.config.ts has cacheComponents and partialPrefetching. No performance data available.

## REQ-053 — Accessibility
Status: PARTIAL — ARIA labels, role="dialog", sr-only, aria-current present. Full WCAG 2.2 AA audit not performed.

## REQ-054 — Reliability
Status: PARTIAL — try/catch on API routes ✓. No application logging beyond console.log. No database backup. No health monitoring.
