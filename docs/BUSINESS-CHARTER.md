# BUSINESS CHARTER
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Evidence paths: app/layout.tsx, app/about/page.tsx, data/products.ts, data/events.ts, data/testimonials.ts, 100.md, app/api/checkout/route.ts, components/ui/SiteFooter.tsx
Label key: OBSERVED = confirmed from source; INFERRED = reasoned from evidence; OWNER-CONFIRMED = approved by PO; UNVERIFIED = not yet confirmed

---

## Product Name
Definitely-Chosen Ministries
Legal entity: Definitely-Chosen Ministries LLC
OBSERVED — app/layout.tsx L27 (title metadata), SiteFooter.tsx (copyright), app/about/page.tsx

## Business Problem
OBSERVED — Believers who feel stuck without clear identity or purpose lack a personal ministry resource combining spiritual products, intimate gatherings, teaching, and direct pastoral access. The ministry addresses this through prayer-covered physical goods, small-capacity events, and direct engagement with Minister LaTonya Taylor.
Evidence: app/about/page.tsx (bio paragraphs), data/events.ts (event descriptions), 100.md

## Target User
OBSERVED:
- Believers seeking identity, restoration, and spiritual activation (primary consumer)
- Churches and organizations seeking a speaker or altar worker (booking client)
- Individuals requesting personalized greeting cards for recipients in need
- Event attendees at intimate gatherings (capacity 25–50)
Evidence: app/ministry/page.tsx (services list), app/events/page.tsx, data/events.ts, 100.md

## Customer Value Proposition
OBSERVED — Every product is custom-made and prayed over before delivery. Events are intentionally small and personal. The minister provides direct, personal engagement rather than mass-market ministry content.
Evidence: app/shop/success/page.tsx (copy), ShopClient.tsx (custom order note), app/about/page.tsx

## Revenue Model
OBSERVED:
- Direct product sales via Stripe Checkout: apparel $35–$85, spiritual items $15–$65, books $20, digital downloads $10
- Speaking engagement bookings: ⚠️ UNVERIFIED — no pricing logic in code
- Custom greeting card service: ⚠️ UNVERIFIED — form exists but no payment attached
- Event registration fees: ❌ GAP-001 — one event has isFree:false but price:0; paid flow not implemented
Evidence: data/products.ts, data/events.ts, app/ministry/page.tsx, app/api/checkout/route.ts

## Primary Business Workflows
OBSERVED:

1. Shop & Checkout (working end-to-end)
   Visitor → /shop → adds to cart (browser state) → POST /api/checkout → Stripe Checkout → /shop/success

2. Greeting Card Request (UI only — data discarded)
   Visitor → /ministry → fills CardForm → setSubmitted(true) — no API call
   ❌ GAP-005

3. Event Registration (UI only — data discarded)
   Visitor → /events → RegistrationModal → setSubmitted(true) — no API call
   ❌ GAP-005

4. Contact / Speaking Booking (UI only — data discarded)
   Visitor → /contact → form → setSubmitted(true) — no API call
   ❌ GAP-005

5. Newsletter Signup (UI only — no provider wired)
   Visitor → NewsletterSignup → setStatus("success") — no API call
   ❌ GAP-005

6. Stripe Webhook (receives but takes no action)
   Stripe → POST /api/webhook → signature verified → console.log → {received:true}
   ❌ GAP-006

## Business Owner
⚠️ UNVERIFIED — cannot be inferred from code. Minister LaTonya Taylor is the named founder and operator.
Legal entity relationship (LLC vs. nonprofit): ⚠️ UNVERIFIED — BD-001 pending owner answer.

## Success Metrics
⚠️ UNVERIFIED — no analytics, tracking pixels, or measurement integrations found.

## Search Discoverability Objectives
OBSERVED partial — public-facing site, all routes publicly accessible.
Target audience: Christian believers, ministry supporters, event attendees.
SEO/GEO baseline: not established. No sitemap, robots.txt, structured data, or analytics.
Public vs. private scope: fully public at this baseline (no auth exists).

## Explicit Non-Goals
⚠️ UNVERIFIED — not documented in code. 100.md lists "Features that require further definition."

## Future Possibilities
INFERRED from 100.md and codebase placeholders:
- Amazon product links (100.md items 24–25)
- Buy now / pay later via Klarna or Afterpay (100.md item 17)
- Administrative dashboard (100.md items 67–80)
- Eventbrite integration (100.md item 57)
- Prayer audio browser playback
- Two additional books in progress (resources/page.tsx "Coming Soon" placeholders)
- Teaching content (teaching/page.tsx placeholder)
- Donation processing (deferred pending BD-001 legal entity confirmation)
