# SEO STRATEGY
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Evidence paths: app/layout.tsx, all page files, next.config.ts, public/
Observed/proposed: OBSERVED unless marked PROPOSED

---

## Authority and Scope
Product Owner: Minister LaTonya Taylor / Definitely-Chosen Ministries LLC
Production origin: ⚠️ UNVERIFIED — NEXT_PUBLIC_SITE_URL=http://localhost:3000 (❌ GAP-016)
Target audiences: Christian believers, ministry supporters, event attendees, speaking engagement bookers
Approved indexable routes: all public routes (no auth exists; no exclusion policy established)
Excluded routes: none currently configured — ❌ GAP-018 (no robots.txt)
Applicable requirement IDs: NFR-007, NFR-008, NFR-009, NFR-010

---

## Application Visibility
Mixed public-facing: marketing, ministry information, e-commerce, events. All routes publicly accessible. No authentication.

---

## Rendering
Next.js App Router. Server-rendered HTML for most pages (RSC). "use client" pages: /ministry, /events, /contact, /shop (ShopClient). Static content (product listings, event listings) is imported client-side from data/ files — crawler indexability of product content is ⚠️ UNVERIFIED.

---

## Current Metadata Inventory

| Route | title | description | openGraph | canonical |
|---|---|---|---|---|
| / (root layout) | ✓ | ✓ | ✓ (type:website) | ❌ absent |
| /about | ✓ | ✓ | ❌ absent | ❌ absent |
| /shop | ✓ | ✓ | ❌ absent | ❌ absent |
| /resources | ✓ | ✓ | ❌ absent | ❌ absent |
| /ministry | ❌ no metadata export | ❌ | ❌ | ❌ |
| /events | ❌ no metadata export | ❌ | ❌ | ❌ |
| /contact | ❌ no metadata export | ❌ | ❌ | ❌ |
| /teaching | ❌ no metadata export | ❌ | ❌ | ❌ |
| /shop/success | ❌ no metadata export | ❌ | ❌ | ❌ — should be noindex |

---

## SEO Requirements (PROPOSED — not yet implemented)

SEO-001: All public pages SHALL return server-rendered HTML with meaningful content. OBSERVED — RSC pages do; "use client" pages render shell server-side.

SEO-002: All public pages SHALL have unique descriptive title, description, and Open Graph metadata. PARTIAL — 4 of 9 pages have title/description; 1 has OG. ❌ GAP-020.

SEO-003: Canonical URLs SHALL be set on all public pages using the production origin. NOT IMPLEMENTED. ❌ GAP-020.

SEO-004: app/robots.ts SHALL exclude /api/*, /shop/success, and future /admin/* from crawlers. NOT IMPLEMENTED. ❌ GAP-018.

SEO-005: app/sitemap.ts SHALL list all approved canonical indexable URLs. NOT IMPLEMENTED. ❌ GAP-018.

SEO-006: Relevant structured data (Organization, LocalBusiness, Product, Event) SHALL match visible verified content. NOT IMPLEMENTED. ❌ GAP-019.

SEO-007: /shop/success SHALL have a noindex directive. NOT IMPLEMENTED.

SEO-008: Production indexing configuration and authorized monitoring access SHALL be verified before launch. NOT RUN. ⚠️ UNVERIFIED.

---

## Measurement
Search Console: not configured. ⚠️ UNVERIFIED.
Analytics: not configured. ❌ GAP-015.
Baseline date: not established.

---

## Acceptance
Tests, evidence, exceptions and Product Owner approval: PENDING — no tests run at this baseline.
