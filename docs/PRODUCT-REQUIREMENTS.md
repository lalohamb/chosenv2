# PRODUCT REQUIREMENTS
Status: UPDATED — 2025-07-15
Current SHA: 0dbcf1a
Branch: main
Evidence paths: app/ (all routes), data/, components/

---

## User Roles

### Anonymous Visitor
Can:
- Browse all public pages including /devotionals, /prayer-card, /donate
- Subscribe to weekly devotionals
- Submit prayer card requests (email, SMS, or mailed letter)
- Make donations via Stripe Checkout
- Add products to cart and initiate Stripe Checkout
- Submit contact, event registration, newsletter, and speaking inquiry forms
- View and submit testimonials

Cannot:
- Log in or create an account
- Access /admin/* routes
- Manage any content

### Operator / Administrator
Can (via /admin/*):
- View prayer requests, speaking inquiries, card orders, event registrations
- Update card order and speaking inquiry status
- Approve/revoke testimonials
- View newsletter subscribers
- View orders

Cannot yet (pending M7):
- Create/edit/publish devotionals
- View devotional subscribers
- View prayer card requests
- View donation history

### Stripe (external system)
- Processes payments for shop orders and donations
- Delivers webhook events to /api/webhook

---

## Core Features

### Feature: Product Catalog and Shop
Status: IMPLEMENTED — checkout, fulfillment, email confirmation, digital download delivery all working.
User flow: /shop → filter → add to cart → checkout → Stripe → /shop/success

### Feature: Prayer Card / Prayer Request
Business purpose: Allow visitors to send a personalized, prayed-over prayer card to someone they love via email, SMS, or physical mail.
User flow: /prayer-card → select delivery method → fill sender/recipient/prayer details → submit
Required data: sender info, recipient info, delivery method + contact details, occasion, what they mean to you, prayer focus, message theme, personal message, special instructions
Success condition: Request saved to prayer_card_requests; operator receives full notification email; sender receives confirmation
Status: IMPLEMENTED — ⚠️ GAP-028 (4 DB columns missing), ⚠️ GAP-031 (no admin page)

### Feature: Weekly Devotionals
Business purpose: Publish weekly scripture-based devotionals and grow a dedicated subscriber list.
User flow: /devotionals → read this week's word → subscribe with first name + email
Required data: devotional (title, scripture, body, published_at), subscriber (first_name, email)
Success condition: Subscriber saved to devotional_subscribers; devotionals displayed from DB
Status: PARTIALLY IMPLEMENTED — ⚠️ GAP-026 (static data, not DB-driven), ⚠️ GAP-031 (no admin page to publish devotionals)

### Feature: Donations
Business purpose: Allow supporters to sow financially into the ministry.
User flow: Click GIVE tab (right edge, any page) → /donate slides in from right → select amount → optional note → Stripe Checkout → success state. BACK tab (left edge) returns to home.
Required data: amount (cents), optional note
Success condition: Stripe session created; payment completed; donor receives confirmation email; donation recorded in DB
Status: PARTIALLY IMPLEMENTED — ⚠️ GAP-027 (no webhook handler, no DB record, no confirmation email). Slide-in transition works. BACK navigates to / (GAP-034).

### Feature: Event Registration
Status: IMPLEMENTED — registrations saved to DB, confirmation emails sent.

### Feature: Contact / Speaking Booking
Status: IMPLEMENTED — contact form routes prayer/speaking subjects to dedicated endpoints.

### Feature: Newsletter Signup
Status: IMPLEMENTED — subscribers saved to DB + MailerLite sync.

### Feature: Greeting Card Request (renamed: Prayer Card Request)
Status: SUPERSEDED — moved to dedicated /prayer-card page with expanded fields and delivery method selector. Form removed from /ministry page.

### Feature: Ministry Information Pages
Pages: /, /about, /ministry, /teaching, /events, /resources, /contact, /devotionals, /prayer-card, /donate
Status: IMPLEMENTED — /teaching is placeholder only (❌ GAP-021)

---

## Functional Requirements

FR-001: The shop SHALL display all products, filterable by product line. Status: IMPLEMENTED.
FR-002: A visitor SHALL be able to add products to a cart and adjust quantities. Status: IMPLEMENTED (ephemeral).
FR-003: Checkout SHALL redirect to Stripe-hosted payment page. Status: IMPLEMENTED.
FR-004: After payment, visitor SHALL be redirected to /shop/success. Status: IMPLEMENTED.
FR-005: Webhook SHALL verify Stripe signatures. Status: IMPLEMENTED.
FR-006: Prayer card request form SHALL collect all fields and transmit to operator. Status: IMPLEMENTED. ⚠️ GAP-028 (4 fields not stored in DB).
FR-007: Event registration SHALL save registration and send confirmation email. Status: IMPLEMENTED.
FR-008: Contact form SHALL transmit data to operator. Status: IMPLEMENTED.
FR-009: Newsletter form SHALL subscribe visitor to email list. Status: IMPLEMENTED.
FR-010: Site SHALL display upcoming events. Status: IMPLEMENTED.
FR-011: Resources page SHALL display books and digital downloads. Status: IMPLEMENTED.
FR-012: Site SHALL display testimonials on homepage. Status: IMPLEMENTED (DB-driven, moderated).
FR-013: Teaching section SHALL provide biblical teaching content. Status: PLACEHOLDER. ❌ GAP-021.
FR-014: Webhook SHALL take fulfillment action on checkout.session.completed. Status: IMPLEMENTED for shop orders. ⚠️ GAP-027 (donations not handled).
FR-015: Customizable products SHALL collect customization details. Status: IMPLEMENTED (customNote in cart UI).
FR-016: Item prices SHALL be validated server-side. Status: IMPLEMENTED.
FR-017: Digital product purchases SHALL deliver download links. Status: IMPLEMENTED.
FR-018: Visitors SHALL be able to subscribe to weekly devotionals with first name + email. Status: IMPLEMENTED. ⚠️ GAP-026 (devotionals not yet DB-driven).
FR-019: Devotionals SHALL be published and managed by the operator without code deployment. Status: NOT IMPLEMENTED. ⚠️ GAP-031.
FR-020: Visitors SHALL be able to make donations via Stripe Checkout. Status: IMPLEMENTED. ⚠️ GAP-027 (completion not tracked).
FR-021: Completed donations SHALL be recorded and trigger a confirmation email. Status: NOT IMPLEMENTED. ⚠️ GAP-027.

---

## Non-Functional Requirements

NFR-001: All pages SHALL be server-rendered or statically generated. Status: IMPLEMENTED.
NFR-002: Application SHALL use HTTPS in production. Status: ⚠️ UNVERIFIED. ❌ GAP-016.
NFR-003: Stripe secret keys SHALL only be accessed server-side. Status: IMPLEMENTED.
NFR-004: Site SHALL meet WCAG 2.2 AA. Status: PARTIAL — full audit pending M8.
NFR-005: API routes SHALL implement rate limiting. Status: NOT IMPLEMENTED. ❌ GAP-011.
NFR-006: /api/checkout SHALL validate all inputs server-side. Status: IMPLEMENTED.
NFR-007: Site SHALL have sitemap.xml and robots.txt. Status: IMPLEMENTED. ⚠️ GAP-030 (new pages not in sitemap).
NFR-008: All public pages SHALL have complete metadata. Status: PARTIAL. ⚠️ GAP-029 (/devotionals, /prayer-card, /donate missing metadata).
NFR-009: Site SHALL implement JSON-LD structured data. Status: PARTIAL. ⚠️ GAP-029 (new pages missing JSON-LD).
NFR-010: Site SHALL have analytics integration. Status: NOT IMPLEMENTED. ❌ GAP-015.

---

## Deferred Features

| Feature | Status | Phase |
|---|---|---|
| Teaching content | Deferred — content not available | M8+ |
| /speaking dedicated page | Proposed | M7 |
| Customer accounts | Deferred — owner decision required (BD-019) | M8+ |
| Amazon product links | Deferred — owner decision required (BD-013) | M8+ |
| Google Calendar integration | Deferred — owner decision required (BD-010) | M8+ |
| Prayer wall | Deferred — owner decision required (BD-011) | M8+ |
| Media gallery | Not yet scoped | M8+ |
| Partnerships page | Not yet scoped | M8+ |
| Digital business card | Not yet scoped | M8+ |
| Product variants (size, color) | Deferred | M8 |
| Inventory tracking | Deferred | M8 |
| Promotional codes | Deferred | M8 |
