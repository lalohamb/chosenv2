# REQUIREMENTS TRACEABILITY MATRIX
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding

PRODUCT-REQUIREMENTS.md is the source of requirement meaning. This matrix links evidence, not new requirements.
NOT RUN / UNKNOWN is not PASS. No requirement is VERIFIED at this baseline — no tests exist.

---

| Req ID | Description (summary) | Status | Implementation Path | Test ID | Result | Gap IDs | Phase | PO Accepted |
|---|---|---|---|---|---|---|---|---|
| FR-001 | Shop displays all products, filterable by line | OBSERVED | components/shop/ShopClient.tsx | None | NOT RUN | — | M0 | Pending |
| FR-002 | Cart add/update/remove works | OBSERVED (partial) | ShopClient.tsx | None | NOT RUN | GAP-004 | M0/M2 | Pending |
| FR-003 | Checkout redirects to Stripe | OBSERVED | app/api/checkout/route.ts | None | NOT RUN | GAP-009, GAP-010 | M0 | Pending |
| FR-004 | /shop/success shown after payment | OBSERVED | app/shop/success/page.tsx | None | NOT RUN | — | M0 | Pending |
| FR-005 | Webhook verifies Stripe signature | OBSERVED | app/api/webhook/route.ts | None | NOT RUN | GAP-003 | M0 | Pending |
| FR-006 | Greeting card form collects fields and transmits data | UI ONLY | app/ministry/page.tsx | None | NOT RUN | GAP-005 | M1 | Pending |
| FR-007 | Event registration collects fields, saves, sends confirmation | UI ONLY | app/events/page.tsx | None | NOT RUN | GAP-005 | M1 | Pending |
| FR-008 | Contact form collects fields and transmits data | UI ONLY | app/contact/page.tsx | None | NOT RUN | GAP-005 | M1 | Pending |
| FR-009 | Newsletter subscribes visitor | UI ONLY | NewsletterSignup.tsx | None | NOT RUN | GAP-005 | M1 | Pending |
| FR-010 | Events displayed with all details | OBSERVED (partial) | app/events/page.tsx, data/events.ts | None | NOT RUN | GAP-001 | M0 | Pending |
| FR-011 | Resources page shows books and digital downloads | OBSERVED | app/resources/page.tsx | None | NOT RUN | — | M0 | Pending |
| FR-012 | Testimonials shown on homepage | OBSERVED (static) | TestimonialsSection.tsx | None | NOT RUN | — | M0 | Pending |
| FR-013 | Teaching section provides content | PLACEHOLDER | app/teaching/page.tsx | None | NOT RUN | GAP-021 | Deferred | Pending |
| FR-014 | Webhook triggers fulfillment action on completed order | NOT IMPLEMENTED | app/api/webhook/route.ts | T-004 | NOT RUN | GAP-006 | M1 | Pending |
| FR-015 | Customizable products capture customization details | NOT IMPLEMENTED | — | None | NOT RUN | GAP-012 | M2 | Pending |
| FR-016 | Item prices validated server-side | NOT IMPLEMENTED | — | T-001, T-002 | NOT RUN | GAP-010 | M1 | Pending |
| FR-017 | Digital product purchases result in delivery | NOT IMPLEMENTED | — | T-005 | NOT RUN | GAP-025 | M1 | Pending |
| NFR-001 | Pages server-rendered by Next.js App Router | OBSERVED | next.config.ts, app/ | None | NOT RUN | — | M0 | Pending |
| NFR-002 | HTTPS in production | UNVERIFIED | — | None | NOT RUN | GAP-016 | M1 | Pending |
| NFR-003 | Stripe keys server-side only | OBSERVED | app/api/ | None | NOT RUN | — | M0 | Pending |
| NFR-004 | WCAG 2.2 AA accessibility | PARTIAL | All components | None | NOT RUN | — | M7 | Pending |
| NFR-005 | Rate limiting on /api/checkout | NOT IMPLEMENTED | — | T-018 | NOT RUN | GAP-011 | M1 | Pending |
| NFR-006 | Server-side input validation on /api/checkout | NOT IMPLEMENTED | — | T-001 | NOT RUN | GAP-010 | M1 | Pending |
| NFR-007 | sitemap.xml and robots.txt present | NOT IMPLEMENTED | — | None | NOT RUN | GAP-018 | M3 | Pending |
| NFR-008 | All public pages have complete metadata | PARTIAL | app/layout.tsx (partial) | None | NOT RUN | GAP-020 | M3 | Pending |
| NFR-009 | Structured data (JSON-LD) on key pages | NOT IMPLEMENTED | — | None | NOT RUN | GAP-019 | M3 | Pending |
| NFR-010 | Analytics integration | NOT IMPLEMENTED | — | None | NOT RUN | GAP-015 | M3 | Pending |
| SEO-001 | Public pages return server-rendered HTML | OBSERVED (partial) | RSC pages | None | NOT RUN | — | M3 | Pending |
| SEO-002 | Unique metadata on all public pages | PARTIAL | app/layout.tsx | None | NOT RUN | GAP-020 | M3 | Pending |
| SEO-003 | Canonical URLs on all public pages | NOT IMPLEMENTED | — | None | NOT RUN | GAP-020 | M3 | Pending |
| SEO-004 | robots.ts excludes /api/*, /shop/success, /admin/* | NOT IMPLEMENTED | — | None | NOT RUN | GAP-018 | M3 | Pending |
| SEO-005 | sitemap.ts lists approved canonical URLs | NOT IMPLEMENTED | — | None | NOT RUN | GAP-018 | M3 | Pending |
| SEO-006 | Structured data matches visible verified content | NOT IMPLEMENTED | — | None | NOT RUN | GAP-019 | M3 | Pending |
| SEO-007 | /shop/success has noindex | NOT IMPLEMENTED | — | None | NOT RUN | — | M3 | Pending |
| GEO-001 | Consistent entity info across pages and structured data | PARTIAL (prose only) | app/about/page.tsx | None | NOT RUN | GAP-019 | M3 | Pending |
| GEO-006 | AI crawler policy documented and configured | NOT IMPLEMENTED | — | None | NOT RUN | GAP-018 | M3 | Pending |
