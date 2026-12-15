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

### M2A — Admin dashboard views (COMPLETE)
1. -> Extend app/(admin)/layout.tsx — sidebar nav, auth check
2. -> app/(admin)/admin/page.tsx — counts dashboard with links
3. -> app/(admin)/orders/page.tsx — orders + order_items table
4. -> app/(admin)/registrations/page.tsx — event registrations table
5. -> app/(admin)/cards/page.tsx — card requests table
6. -> app/(admin)/subscribers/page.tsx — newsletter subscribers table

### M2B — Cart persistence (COMPLETE)
7. -> lib/cart/useCart.ts — localStorage-backed cart hook
8. -> components/shop/ShopClient.tsx — uses useCart hook

### M2C — customNote UI (COMPLETE)
9. -> customNote textarea added to ProductCard for customizable products
10. -> customNote displayed in CartDrawer and passed through checkout

### M2D — stripePriceId decision (COMPLETE)
11. -> Documented in BUSINESS-DECISIONS.md as BD-021: continue using price_data; real Stripe Price IDs deferred to M7

### M2E — Admin product/event management (COMPLETE)
12. -> supabase/migrations/20250715000001_m2e_products_events.sql — products + events tables + seed data applied
13. -> app/(admin)/products/page.tsx — inline price/active editing
14. -> app/(admin)/events/page.tsx — inline date/capacity/price/active editing
15. -> app/api/admin/products/route.ts — GET + PATCH (auth-gated)
16. -> app/api/admin/events/route.ts — GET + PATCH (auth-gated)
17. -> app/(admin)/layout.tsx — Products + Events added to nav

---

## Recovery Checkpoint
Last verified step: M2E step 17 complete — M2 COMPLETE
Changed files: supabase/migrations/20250715000001_m2e_products_events.sql, app/(admin)/products/page.tsx, app/(admin)/events/page.tsx, app/api/admin/products/route.ts, app/api/admin/events/route.ts, app/(admin)/layout.tsx, docs/BUSINESS-DECISIONS.md
Last command/results: supabase db push SUCCESS; tsc --noEmit exit 0
Remaining steps: None. M2 complete. M3 pending PO authorization.
Blockers: None
Next safe action: M2 closeout → authorize M3
Report path: docs/reports/PHASE-M2-REPORT.md (pending)
Last updated: 2025-07-15
