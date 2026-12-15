# CURRENT PHASE
Phase ID/title: M2 — Database + Persistence + Admin Foundation
Status: IN PROGRESS
Owner authorization reference and date: PO authorized M2 2025-07-15
Roadmap revision: DEVELOPMENT-ROADMAP.md (approved 2025-07-15)
Starting branch/SHA: governance/onboarding / 56e64c3

---

## Scope
Objective: Make the operator self-sufficient — products and events manageable without code deploys. Persist cart across sessions. Wire stripePriceId to real Stripe prices. Add customNote UI for apparel orders.

Requirement IDs: FR-002, FR-004, FR-011, FR-015
Gap IDs: GAP-004, GAP-008, GAP-012, GAP-013
Architecture invariants: All DB writes via service role only; RLS enforced; no client-side secrets; admin routes protected by middleware
Allowed files:
- app/(admin)/admin/page.tsx (extend stub dashboard)
- app/(admin)/products/page.tsx (new)
- app/(admin)/events/page.tsx (new)
- app/(admin)/orders/page.tsx (new)
- app/(admin)/registrations/page.tsx (new)
- app/(admin)/cards/page.tsx (new)
- app/(admin)/subscribers/page.tsx (new)
- app/api/admin/products/route.ts (new)
- app/api/admin/events/route.ts (new)
- components/shop/ShopClient.tsx (add customNote UI)
- lib/cart/ (new — cart persistence via localStorage)
- supabase/migrations/ (new migration for products/events tables if seeding)
- package.json
Exclusions: No UI redesign; no new public pages; no SEO changes; no Stripe live keys; no payment flow changes
SEO/GEO impact: None — admin routes are noindex (middleware will add header)
STOP conditions: Change to files outside allowed list; destructive migration on existing M1B tables; live Stripe transaction; deployment without authorization

---

## Implementation Steps

### M2A — Admin dashboard views (read-only)
1. Extend app/(admin)/admin/page.tsx — nav links to sub-sections
2. app/(admin)/orders/page.tsx — list orders + order_items from DB
3. app/(admin)/registrations/page.tsx — list event_registrations from DB
4. app/(admin)/cards/page.tsx — list card_orders from DB
5. app/(admin)/subscribers/page.tsx — list newsletter_subscribers from DB

### M2B — Cart persistence (GAP-004)
6. lib/cart/useCart.ts — localStorage-backed cart hook replacing ephemeral state
7. Update components/shop/ShopClient.tsx to use persistent cart

### M2C — customNote UI (GAP-012)
8. Add customNote textarea to ShopClient for customizable products
9. Pass customNote through checkout metadata to Stripe session

### M2D — stripePriceId wiring (GAP-008)
10. Evaluate whether to use Stripe Price IDs or continue with price_data
11. Document decision in BUSINESS-DECISIONS.md

### M2E — Admin product/event management (GAP-013 partial)
12. Seed products and events into Supabase (new migration)
13. app/(admin)/products/page.tsx — view/edit products
14. app/(admin)/events/page.tsx — view/edit events
15. app/api/admin/products/route.ts — CRUD API (service role)
16. app/api/admin/events/route.ts — CRUD API (service role)

---

## Recovery Checkpoint
Last verified step: M2 not yet started
Changed files: none yet
Last command/results: M1 closeout commit pending
Remaining steps: M2A through M2E
Blockers: None
Next safe action: Begin M2A — extend admin dashboard with nav + read-only views
Report path: docs/reports/PHASE-M2-REPORT.md (pending)
Last updated: 2025-07-15
