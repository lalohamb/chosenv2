# ACCEPTANCE CRITERIA
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Date: 2025-07-15

A requirement is complete only when all applicable Definition of Done conditions are met. No requirement may be marked COMPLETE without evidence.

---

## Definition of Done

1. Functionality is implemented
2. Database dependencies are established
3. Authentication and authorization enforced where applicable
4. Input validation implemented
5. Error handling implemented
6. Mobile responsiveness verified
7. Accessibility requirements evaluated
8. Functional testing completed
9. Security testing completed where applicable
10. Administrative controls available where required
11. Documentation updated
12. Requirements traceability updated
13. Acceptance criteria satisfied
14. Verification evidence recorded

---

## M1 Acceptance Criteria

### AC-M1-001 — Security fixes
- [ ] .env.local confirmed in .gitignore; git history checked for prior commits
- [ ] RESEND_API_KEY and MAILER_API_KEY rotated
- [ ] /api/checkout validates item prices against server-side product catalog
- [ ] /api/checkout rejects requests with unknown product IDs
- [ ] STRIPE_WEBHOOK_SECRET has explicit null guard
- [ ] /shop present in primary navigation
- [ ] NEXT_PUBLIC_SITE_URL set to production domain

### AC-M1-002 — Database
- [ ] Supabase project created and owned by client
- [ ] All M1 migrations applied and version-controlled
- [ ] RLS enabled on all tables
- [ ] Existing static data seeded (14 products, 2 events, 6 testimonials)
- [ ] Migration rollback procedure documented

### AC-M1-003 — Authentication
- [ ] Admin login page at /admin/login
- [ ] All /admin/* routes return 401/redirect for unauthenticated users
- [ ] Super admin account created for owner
- [ ] Password reset flow works
- [ ] Session expires appropriately

### AC-M1-004 — Email wiring
- [ ] Contact form submission → operator receives email within 60 seconds
- [ ] Contact form submission → saved to contact_messages table
- [ ] Newsletter signup → subscriber added to MailerLite list
- [ ] Completed Stripe order → customer receives confirmation email
- [ ] Completed Stripe order → order saved to orders + order_items tables
- [ ] Digital product purchase → customer receives download link email
- [ ] Download link expires after configured period
- [ ] Event registration → attendee receives confirmation email
- [ ] Event registration → saved to event_registrations table
- [ ] Greeting card request → operator receives notification email
- [ ] Greeting card request → saved to card_orders table

---

## M2 Acceptance Criteria

### AC-M2-001 — Product management
- [ ] Admin can create a product with name, description, price, category, images
- [ ] Admin can edit and archive products
- [ ] Admin can upload product images (stored in Supabase Storage)
- [ ] Admin can manage product variants (size, color)
- [ ] Admin can set inventory counts
- [ ] Product changes reflect on /shop without code deployment
- [ ] Featured products appear on homepage

### AC-M2-002 — Order management
- [ ] Admin can view all orders with status
- [ ] Admin can update order fulfillment status
- [ ] Admin can process refunds via Stripe
- [ ] Order export to CSV works

### AC-M2-003 — Cart
- [ ] Cart persists across page refresh (localStorage)
- [ ] Customizable products show customization note input in cart
- [ ] Promo code field present and validated server-side

---

## M3 Acceptance Criteria

### AC-M3-001 — Event management
- [ ] Admin can create, edit, cancel, and publish events
- [ ] Published events appear on /events and homepage
- [ ] Past events are excluded from upcoming events display
- [ ] Individual event detail pages exist at /events/[id]
- [ ] Event capacity is enforced (registration closes when full)
- [ ] Registration deadline is enforced

### AC-M3-002 — Google Calendar
- [ ] Admin can authorize Google Calendar via OAuth
- [ ] Published events export to Google Calendar
- [ ] Sync status is visible in admin
- [ ] Private admin events do not auto-publish to website

### AC-M3-003 — SEO/GEO
- [ ] sitemap.xml present and valid
- [ ] robots.txt present with appropriate directives
- [ ] All public pages have title, description, canonical, Open Graph
- [ ] JSON-LD present for Organization, Product, Event
- [ ] /shop/success has noindex
- [ ] /api/* excluded from crawlers

---

## M4 Acceptance Criteria

### AC-M4-001 — Prayer ministry
- [ ] /prayer page exists with prayer request form
- [ ] Prayer requests saved to database with confidential flag
- [ ] Admin can view, categorize, and update prayer request status
- [ ] Confidential requests not visible to store_manager or event_coordinator roles
- [ ] Prayer request acknowledgment email sent to submitter

### AC-M4-002 — Speaking engagements
- [ ] /speaking page exists with full request form
- [ ] Speaking inquiries saved to database
- [ ] Admin receives notification of new inquiry
- [ ] Admin can approve/decline and update status

---

## M5 Acceptance Criteria

### AC-M5-001 — Greeting cards
- [ ] Admin can create and manage card categories and templates
- [ ] Admin can configure questionnaire fields without code changes
- [ ] Customer can complete full 10-step workflow
- [ ] Card order saved to database with all questionnaire responses
- [ ] Payment collected where applicable
- [ ] Admin can track order status through fulfillment

---

## M6 Acceptance Criteria

### AC-M6-001 — Digital business card
- [ ] /card page exists and is mobile-optimized
- [ ] All required fields present (name, title, photo, contact info, links)
- [ ] VCF download works
- [ ] QR code generated and downloadable by admin

---

## M7 Acceptance Criteria

### AC-M7-001 — Security
- [ ] Rate limiting active on all API routes
- [ ] WCAG 2.2 AA audit completed with findings documented
- [ ] Dependency vulnerability scan completed
- [ ] All HIGH and CRITICAL security findings resolved

### AC-M7-002 — Performance
- [ ] Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms on mobile
- [ ] Lighthouse performance score ≥ 80 on mobile

### AC-M7-003 — Testing
- [ ] Checkout flow tested end-to-end with Stripe test mode
- [ ] Webhook handler tested with Stripe CLI
- [ ] All form submissions tested end-to-end
- [ ] Admin RBAC tested for each role
