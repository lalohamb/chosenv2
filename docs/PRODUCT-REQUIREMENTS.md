# PRODUCT REQUIREMENTS
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Evidence paths: app/ (all routes), data/, components/, 100.md
Observed features are separated from proposed requirements.

---

## User Roles

### Anonymous Visitor (only role at this baseline)
Can:
- Browse all public pages
- Add products to cart and adjust quantities
- Initiate Stripe Checkout
- Submit forms (data is silently discarded — ❌ GAP-005)
- View events and open registration modal (data discarded)

Cannot:
- Log in or create an account (no auth exists)
- Manage products, events, orders, or content
- Access any admin functionality

### Operator / Administrator (no implementation exists)
⚠️ UNVERIFIED — no admin interface, no auth, no admin routes exist at this baseline.
Required capabilities documented in 100.md items 67–80 and v1.0 requirements REQ-041.

### Stripe (external system)
Automatically:
- Processes payments
- Delivers webhook events to /api/webhook

---

## Core Features

### Feature: Product Catalog and Shop
Business purpose: Sell ministry merchandise and digital products.
User flow: /shop → filter by line → add to cart → checkout → Stripe → /shop/success
Required data: products (static), cart (browser state), Stripe session
Success condition: Customer completes Stripe payment; redirected to /shop/success
Failure behavior: Stripe error → alert() shown to user
Status: PARTIALLY IMPLEMENTED — checkout works; no order confirmation email (❌ GAP-006); client-controlled pricing (❌ GAP-010); no digital download delivery (❌ GAP-025)

### Feature: Greeting Card Request
Business purpose: Allow customers to request personalized, prayer-covered greeting cards.
User flow: /ministry → fill CardForm → submit
Required data: sender info, recipient info, occasion, relationship, message theme
Success condition: Operator receives request and can fulfill it
Failure behavior: N/A — form always shows success
Status: UI ONLY — ❌ GAP-005 (data discarded on submit)

### Feature: Event Registration
Business purpose: Allow visitors to register for ministry events.
User flow: /events → EventCard → Register Now → RegistrationModal → submit
Required data: name, email, phone, attendee count, dietary needs, prayer request
Success condition: Registration saved; confirmation email sent; capacity enforced
Failure behavior: N/A — form always shows success
Status: UI ONLY — ❌ GAP-005 (data discarded on submit)

### Feature: Contact / Speaking Booking
Business purpose: Allow visitors to contact the ministry and book speaking engagements.
User flow: /contact → fill form → submit
Required data: name, email, phone, subject, message
Success condition: Operator receives message
Status: UI ONLY — ❌ GAP-005 (data discarded on submit)

### Feature: Newsletter Signup
Business purpose: Build an email list for ministry communications.
User flow: Any page → NewsletterSignup → submit email
Success condition: Email added to MailerLite list
Status: UI ONLY — ❌ GAP-005 (no email provider wired)

### Feature: Ministry Information Pages
Business purpose: Present the ministry's identity, services, and resources.
Pages: /, /about, /ministry, /teaching, /events, /resources, /contact
Status: IMPLEMENTED (static content) — /teaching is placeholder only (❌ GAP-021)

---

## Functional Requirements

FR-001: The shop SHALL display all products from the catalog, filterable by product line.
Status: IMPLEMENTED. Evidence: ShopClient.tsx.

FR-002: A visitor SHALL be able to add products to a cart and adjust quantities.
Status: IMPLEMENTED (ephemeral). Evidence: ShopClient.tsx. ❌ GAP-004 (no persistence).

FR-003: Checkout SHALL redirect the visitor to a Stripe-hosted payment page.
Status: IMPLEMENTED. Evidence: app/api/checkout/route.ts.

FR-004: After successful payment, the visitor SHALL be redirected to /shop/success.
Status: IMPLEMENTED. Evidence: app/api/checkout/route.ts L36 (success_url).

FR-005: The webhook endpoint SHALL verify Stripe signatures before processing events.
Status: IMPLEMENTED. Evidence: app/api/webhook/route.ts L21–28.

FR-006: The greeting card request form SHALL collect all required fields and transmit data to the operator.
Status: UI ONLY. ❌ GAP-005. Evidence: app/ministry/page.tsx.

FR-007: The event registration form SHALL collect all required fields, save the registration, and send a confirmation email.
Status: UI ONLY. ❌ GAP-005. Evidence: app/events/page.tsx.

FR-008: The contact form SHALL collect all required fields and transmit data to the operator.
Status: UI ONLY. ❌ GAP-005. Evidence: app/contact/page.tsx.

FR-009: The newsletter form SHALL subscribe the visitor to the email list.
Status: UI ONLY. ❌ GAP-005. Evidence: NewsletterSignup.tsx.

FR-010: The site SHALL display upcoming events with date, time, location, capacity, and description.
Status: IMPLEMENTED (static). Evidence: app/events/page.tsx, data/events.ts. ❌ GAP-001.

FR-011: The resources page SHALL display books and digital downloads with purchase links.
Status: IMPLEMENTED. Evidence: app/resources/page.tsx.

FR-012: The site SHALL display testimonials on the homepage.
Status: IMPLEMENTED (static). Evidence: TestimonialsSection.tsx.

FR-013: The teaching section SHALL provide biblical teaching content.
Status: PLACEHOLDER ONLY. ❌ GAP-021. Evidence: app/teaching/page.tsx.

FR-014: The webhook handler SHALL take fulfillment action on checkout.session.completed.
Status: NOT IMPLEMENTED. ❌ GAP-006. Evidence: app/api/webhook/route.ts L32–35.

FR-015: Customizable products SHALL have a mechanism to collect customization details at purchase time.
Status: NOT IMPLEMENTED. ❌ GAP-012. Evidence: CartItem.customNote defined but no UI.

FR-016: Item prices SHALL be validated server-side against the authoritative product catalog.
Status: NOT IMPLEMENTED. ❌ GAP-010 (CRITICAL). Evidence: app/api/checkout/route.ts L27.

FR-017: Digital product purchases SHALL result in delivery of the purchased digital asset to the customer.
Status: NOT IMPLEMENTED. ❌ GAP-025 (CRITICAL). Evidence: 3 digital products in catalog; no delivery path.

---

## Non-Functional Requirements

NFR-001: All pages SHALL be server-rendered or statically generated by Next.js App Router.
Status: OBSERVED. Evidence: next.config.ts (cacheComponents:true, partialPrefetching:true).

NFR-002: The application SHALL use HTTPS in production.
Status: ⚠️ UNVERIFIED — NEXT_PUBLIC_SITE_URL is http://localhost:3000. ❌ GAP-016.

NFR-003: Stripe secret keys SHALL only be accessed server-side.
Status: OBSERVED. Evidence: app/api/ routes only.

NFR-004: The site SHALL meet WCAG 2.2 AA accessibility standards.
Status: PARTIALLY OBSERVED — ARIA labels, role="dialog", aria-current, sr-only present. Full audit not performed.

NFR-005: API routes SHALL implement rate limiting.
Status: NOT IMPLEMENTED. ❌ GAP-011.

NFR-006: /api/checkout SHALL validate all inputs server-side.
Status: NOT IMPLEMENTED. ❌ GAP-010.

NFR-007: The site SHALL have a sitemap.xml and robots.txt.
Status: NOT IMPLEMENTED. ❌ GAP-018.

NFR-008: All public pages SHALL have complete metadata (title, description, canonical, Open Graph).
Status: PARTIAL. ❌ GAP-020. /ministry, /events, /contact, /teaching, /shop/success missing metadata exports.

NFR-009: The site SHALL implement structured data (JSON-LD) for key entities.
Status: NOT IMPLEMENTED. ❌ GAP-019.

NFR-010: The site SHALL have analytics integration.
Status: NOT IMPLEMENTED. ❌ GAP-015.

---

## Deferred Features

| Feature | Reason deferred | Possible future phase |
|---|---|---|
| Admin dashboard | No database or auth; requires M2 | M2 |
| Order management | No database | M2 |
| Product variants (size, color) | No database | M2 |
| Inventory tracking | No database | M2 |
| Promotional codes | No database | M2 |
| Shipping calculation | Owner decision required (BD-015) | M2 |
| Tax calculation | Owner decision required | M2 |
| Google Calendar integration | Owner decision required (BD-010) | M3 |
| Customer accounts | Owner decision required (BD-019) | M3+ |
| Amazon product links | Owner decision required (BD-013) | M3+ |
| Buy now / pay later | Owner decision required | M3+ |
| Donation processing | Owner decision required (BD-001, BD-002) | Deferred indefinitely |
| Prayer wall | Owner decision required (BD-011) | M2+ |
| Digital business card | Not yet scoped | M3+ |
| Teaching content | Content not yet available | M3+ |
| Media gallery | Not yet scoped | M3+ |
| Partnerships page | Not yet scoped | M3+ |
