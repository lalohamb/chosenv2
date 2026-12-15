# BUSINESS DECISIONS
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Date: 2025-07-15

These decisions cannot be inferred from the codebase. Each one materially affects implementation. They must be answered by the business owner before the affected phase begins. Do not treat any item below as having a default answer.

---

## BD-001 — Legal Entity Relationship
Question: What is the legal relationship between Definitely Chosen LLC and the ministry? Are they the same entity, or is the ministry a separate nonprofit?
Why it matters: Affects financial separation, donation processing, tax handling, and whether commercial and ministry revenue can share a Stripe account.
Blocks: M1 (financial architecture), donation feature
Status: ANSWERED — 2025-07-15
Answer: Same legal entity. Definitely Chosen LLC is the ministry. No nonprofit separation. Commercial and ministry revenue share the same Stripe account. Donation processing remains deferred (no separate entity to receive it).

## BD-002 — Nonprofit Status
Question: Is the ministry a legally established nonprofit (501(c)(3) or equivalent)?
Why it matters: Determines whether donation processing is permissible and what payment structures are required.
Blocks: Donation feature (currently deferred)
Status: UNANSWERED

## BD-003 — Donation Processing
Question: Is donation processing required for the initial release or any near-term phase?
Why it matters: Requires separate Stripe account or product configuration, and legal entity confirmation (BD-001, BD-002).
Blocks: Any donation feature
Status: DEFERRED pending BD-001 and BD-002

## BD-004 — Official Branding and Color Selections
Question: Please confirm the final approved color palette. Current implementation uses purple (#41204F/#652A75), gold (#C58A32/#F5D58D), and near-black (#08080B). The requirements reference burnt orange, lilac, and peacock blue. Are these additions to the current palette or replacements?
Why it matters: Affects all UI work in M1+.
Blocks: M1 UI enhancements
Status: UNANSWERED

## BD-005 — Official Product Categories
Question: Please confirm the complete list of product categories for the initial release. Current categories: apparel, spiritual, book, digital. Requirements add: leggings, jackets, ties, lipstick. Are all of these in scope for M2?
Why it matters: Affects database schema, product management UI, and inventory setup.
Blocks: M2
Status: UNANSWERED

## BD-006 — Greeting Card Fulfillment Model
Question: Are greeting cards fulfilled physically (mailed), digitally (emailed PDF/image), or both? Is there a fee for the card service?
Why it matters: Determines whether Supabase Storage is needed for digital card files, whether shipping is required, and how payment is structured.
Blocks: M5
Status: UNANSWERED

## BD-007 — Greeting Card Design
Question: Are greeting cards designed entirely by Minister Taylor (staff-designed), or will customers have any design input beyond the questionnaire?
Why it matters: Determines whether a customer-facing design tool is needed (currently out of scope).
Blocks: M5
Status: UNANSWERED — current assumption is staff-designed only

## BD-008 — Greeting Card Pricing
Question: What is the price for a custom greeting card? Is it a flat fee, tiered by occasion, or included with a minimum purchase?
Why it matters: Required for payment integration in M5.
Blocks: M5
Status: UNANSWERED

## BD-009 — Free vs. Paid Event Registration
Question: For the initial release, should event registration support paid events? The quarterly-gathering-q1-2026 event has isFree:false but price:0 — is this event free or will it have a fee?
Why it matters: Paid event registration requires Stripe integration in the registration flow. Free-only registration is simpler.
Blocks: M2 (event registration backend)
Status: UNANSWERED — see GAP-001

## BD-010 — Google Calendar Sync Direction and Ownership
Question: (a) Which Google account owns the ministry calendar? (b) Should the initial integration be export-only (website → Google) or bidirectional? (c) What are the conflict resolution rules if an event is modified in both places?
Why it matters: Bidirectional sync without conflict rules risks data loss. Export-only is safer for initial release.
Blocks: M3 (Google Calendar integration)
Status: UNANSWERED

## BD-011 — Prayer Request Confidentiality and Prayer Wall
Question: (a) Should prayer requests be confidential by default? (b) Is a public prayer wall desired? If yes, what is the approval process for publishing a request?
Why it matters: Confidential prayer requests must never be auto-published. A prayer wall requires explicit consent and admin approval workflow.
Blocks: M4
Status: UNANSWERED — current assumption is confidential by default, prayer wall deferred

## BD-012 — Speaking Engagement Approval Procedures
Question: What is the process for approving or declining a speaking engagement inquiry? Who reviews them? What is the expected response time?
Why it matters: Determines the admin workflow and automated notification design.
Blocks: M4
Status: UNANSWERED

## BD-013 — Amazon Commercial Relationship
Question: What is the intended Amazon relationship for books and products? Options: Amazon KDP (self-publishing), Amazon affiliate links, Amazon marketplace seller, external purchase links only.
Why it matters: Each option has different technical and legal implications. No Amazon integration should be built until this is confirmed.
Blocks: M6 (Amazon links)
Status: UNANSWERED

## BD-014 — Dot Card / NFC Integration
Question: Is there an existing Dot Card or NFC digital business card service in use? Should the website replace it, integrate with it, or operate independently?
Why it matters: Determines whether to build native digital business card functionality or integrate with an existing service.
Blocks: M6
Status: UNANSWERED

## BD-015 — Inventory and Shipping Fulfillment
Question: (a) Does inventory need to be tracked for handmade/custom products? (b) What shipping regions are supported? (c) Is shipping a flat rate, weight-based, or free above a threshold?
Why it matters: Affects database schema, checkout flow, and Stripe configuration.
Blocks: M2
Status: UNANSWERED

## BD-016 — Official Contact Information
Question: Please confirm the official business email address for the website. The phone number (815) 579-0015 is confirmed in the codebase. Is there a business email address to display publicly?
Why it matters: Contact page currently shows no email address — only a form.
Blocks: M1 (contact page)
Status: UNANSWERED

## BD-017 — 2027 Conferences and Ministry Initiatives
Question: Are there specific conferences, events, or ministry initiatives planned for 2027 that should be reflected in the event system design?
Why it matters: May affect event category design and capacity planning.
Blocks: M3
Status: UNANSWERED

## BD-018 — Required Administrative Roles
Question: Who will have admin access to the website? Please confirm which roles are needed for the initial release from: super administrator, business administrator, store manager, event coordinator, ministry administrator, content manager.
Why it matters: Determines the RBAC implementation scope and which role boundaries are critical (especially ministry admin vs. store manager financial separation).
Blocks: M1 (auth setup)
Status: UNANSWERED

## BD-019 — Customer Accounts
Question: Are customer accounts required for the initial release? Customers could track order history, event registrations, and greeting card orders. Alternatively, all interactions can be guest-based with email confirmation.
Why it matters: Customer accounts add significant complexity. Guest checkout is simpler and may be sufficient initially.
Blocks: M6
Status: UNANSWERED — current assumption is guest-only for initial release

## BD-020 — Production Hosting Environment
Question: Where is the application currently deployed or intended to be deployed? (Vercel, AWS, other?) What is the production domain?
Why it matters: NEXT_PUBLIC_SITE_URL must be set correctly. Supabase and Stripe webhook URLs depend on the production domain.
Blocks: M1
Status: ANSWERED — 2025-07-15
Answer: Coolify (self-hosted PaaS). Production domain: definitely-chosen.com. NEXT_PUBLIC_SITE_URL must be set to https://definitely-chosen.com before deployment.

---

## BD-021 — Stripe Price ID Strategy (GAP-008)
Question: Should the checkout use Stripe Price IDs (pre-created in Stripe dashboard) or dynamic price_data?
Why it matters: Stripe Price IDs require each product to be created in the Stripe dashboard first. price_data is dynamic and requires no Stripe setup per product.
Blocks: M2D
Status: ANSWERED — 2025-07-15
Answer: Continue using price_data (dynamic pricing) in /api/checkout. The stripePriceId field in data/products.ts contains placeholder slugs, not real Stripe IDs. Real Stripe Price IDs will be created when the owner sets up live Stripe products in M7 (production readiness). GAP-008 deferred to M7.

BD-001 and BD-020 answered 2025-07-15. Next unanswered question blocking M1: BD-016 (official business email address for the contact page).
