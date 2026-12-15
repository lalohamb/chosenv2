# REQUIREMENTS TRACEABILITY MATRIX
Status: UPDATED — reflects M1–M5 completion
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Current SHA: 92dffdc
Branch: governance/onboarding

PRODUCT-REQUIREMENTS.md is the source of requirement meaning. This matrix links evidence, not new requirements.
NOT RUN / UNKNOWN is not PASS. No requirement is VERIFIED — no automated tests exist yet.

---

| Req ID | Description (summary) | Status | Implementation Path | Test ID | Result | Gap IDs | Phase | PO Accepted |
|---|---|---|---|---|---|---|---|---|
| FR-001 | Shop displays all products, filterable by line | OBSERVED | components/shop/ShopClient.tsx | None | NOT RUN | — | M0 | Pending |
| FR-002 | Cart add/update/remove works | IMPLEMENTED | lib/cart/useCart.ts, ShopClient.tsx | None | NOT RUN | — | M2 | Pending |
| FR-003 | Checkout redirects to Stripe | IMPLEMENTED | app/api/checkout/route.ts | None | NOT RUN | — | M1 | Pending |
| FR-004 | /shop/success shown after payment | OBSERVED | app/shop/success/page.tsx | None | NOT RUN | — | M0 | Pending |
| FR-005 | Webhook verifies Stripe signature | IMPLEMENTED | app/api/webhook/route.ts | None | NOT RUN | — | M1 | Pending |
| FR-006 | Greeting card form collects fields and transmits data | IMPLEMENTED | app/ministry/MinistryClient.tsx, app/api/cards/request/route.ts | T-006 | NOT RUN | — | M1D | Pending |
| FR-007 | Event registration collects fields, saves, sends confirmation | IMPLEMENTED | app/events/EventsClient.tsx, app/api/events/register/route.ts | T-006 | NOT RUN | — | M1D | Pending |
| FR-008 | Contact form collects fields and transmits data | IMPLEMENTED | app/contact/ContactClient.tsx, app/api/contact/route.ts | T-006 | NOT RUN | — | M1D | Pending |
| FR-009 | Newsletter subscribes visitor | IMPLEMENTED | components/ui/NewsletterSignup.tsx, app/api/newsletter/route.ts | T-009 | NOT RUN | — | M1D | Pending |
| FR-010 | Events displayed with all details | IMPLEMENTED | app/events/EventsClient.tsx, data/events.ts | None | NOT RUN | — | M5C | Pending |
| FR-011 | Resources page shows books and digital downloads | OBSERVED | app/resources/page.tsx | None | NOT RUN | — | M0 | Pending |
| FR-012 | Testimonials shown on homepage | IMPLEMENTED | components/home/TestimonialsSection.tsx (DB-backed + submission form) | None | NOT RUN | — | M5B | Pending |
| FR-013 | Teaching section provides content | PLACEHOLDER | app/teaching/page.tsx | None | NOT RUN | GAP-021 | Deferred | Pending |
| FR-014 | Webhook triggers fulfillment action on completed order | IMPLEMENTED | app/api/webhook/route.ts | T-004 | NOT RUN | — | M1D | Pending |
| FR-015 | Customizable products capture customization details | IMPLEMENTED | components/shop/ShopClient.tsx (customNote textarea) | None | NOT RUN | — | M2C | Pending |
| FR-016 | Item prices validated server-side | IMPLEMENTED | app/api/checkout/route.ts (server-side lookup by ID) | T-001, T-002 | NOT RUN | — | M1A | Pending |
| FR-017 | Digital product purchases result in delivery | IMPLEMENTED (partial) | app/api/webhook/route.ts (signed URL generation) | T-005 | NOT RUN | — | M1D | Pending |
| NFR-001 | Pages server-rendered by Next.js App Router | OBSERVED | next.config.ts, app/ | None | NOT RUN | — | M0 | Pending |
| NFR-002 | HTTPS in production | UNVERIFIED | — | None | NOT RUN | GAP-016 | M7 | Pending |
| NFR-003 | Stripe keys server-side only | OBSERVED | app/api/ | None | NOT RUN | — | M0 | Pending |
| NFR-004 | WCAG 2.2 AA accessibility | PARTIAL | All components | None | NOT RUN | — | M7 | Pending |
| NFR-005 | Rate limiting on /api/checkout | IMPLEMENTED | app/api/checkout/route.ts | T-018 | NOT RUN | — | M1A | Pending |
| NFR-006 | Server-side input validation on /api/checkout | IMPLEMENTED | app/api/checkout/route.ts (Zod) | T-001 | NOT RUN | — | M1A | Pending |
| NFR-007 | sitemap.xml and robots.txt present | IMPLEMENTED | app/sitemap.ts, app/robots.ts | None | NOT RUN | — | M3A | Pending |
| NFR-008 | All public pages have complete metadata | IMPLEMENTED | All page.tsx files (server wrappers) | None | NOT RUN | — | M3 | Pending |
| NFR-009 | Structured data (JSON-LD) on key pages | IMPLEMENTED | All public page.tsx files | None | NOT RUN | — | M3C | Pending |
| NFR-010 | Analytics integration | NOT IMPLEMENTED | — | None | NOT RUN | GAP-015 | M7 | Pending |
| SEO-001 | Public pages return server-rendered HTML | OBSERVED | RSC pages | None | NOT RUN | — | M3 | Pending |
| SEO-002 | Unique metadata on all public pages | IMPLEMENTED | All page.tsx server wrappers | None | NOT RUN | — | M3 | Pending |
| SEO-003 | Canonical URLs on all public pages | IMPLEMENTED | metadataBase in root layout | None | NOT RUN | — | M3 | Pending |
| SEO-004 | robots.ts excludes /api/*, /shop/success, /admin/* | IMPLEMENTED | app/robots.ts | None | NOT RUN | — | M3A | Pending |
| SEO-005 | sitemap.ts lists approved canonical URLs | IMPLEMENTED | app/sitemap.ts (8 routes) | None | NOT RUN | — | M3A | Pending |
| SEO-006 | Structured data matches visible verified content | IMPLEMENTED | JSON-LD on all public pages | None | NOT RUN | — | M3C | Pending |
| SEO-007 | /shop/success has noindex | IMPLEMENTED | app/shop/success/page.tsx | None | NOT RUN | — | M3 | Pending |
| GEO-001 | Consistent entity info across pages and structured data | IMPLEMENTED | JSON-LD Organization/LocalBusiness on key pages | None | NOT RUN | — | M3C | Pending |
| GEO-006 | AI crawler policy documented and configured | IMPLEMENTED | app/robots.ts | None | NOT RUN | — | M3A | Pending |
