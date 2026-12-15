# PHASE M2 — DATABASE + PERSISTENCE + ADMIN FOUNDATION REPORT
Status: COMPLETE
Branch: governance/onboarding
Starting SHA: 80410f8
Closing SHA: 3bca5de
Date: 2025-07-15

---

## Objective
Make the operator self-sufficient — products and events manageable without code deploys. Persist cart across sessions. Add customNote UI for apparel orders. Establish admin read-only views for all operational data.

---

## Sub-phases

| Sub-phase | Commit | Description |
|---|---|---|
| M2A | 5e15b70 | Admin dashboard views (read-only) |
| M2B | 5e15b70 | Cart persistence via localStorage |
| M2C | 5e15b70 | customNote UI for customizable products |
| M2D | f8da089 | stripePriceId decision documented (BD-021) |
| M2E | f8da089 | Products + events tables seeded; admin CRUD pages |
| Hotfix | 3bca5de | Route collision fix + stale cache cleared |

---

## Files Changed

### M2A–C
- `app/(admin)/admin/layout.tsx` — sidebar nav with auth check
- `app/(admin)/admin/page.tsx` — counts dashboard
- `app/(admin)/admin/orders/page.tsx` — orders + line items
- `app/(admin)/admin/registrations/page.tsx` — event registrations
- `app/(admin)/admin/cards/page.tsx` — card requests
- `app/(admin)/admin/subscribers/page.tsx` — newsletter subscribers
- `lib/cart/useCart.ts` — localStorage cart hook with SSR hydration guard
- `components/shop/ShopClient.tsx` — useCart hook + customNote textarea

### M2D–E
- `docs/BUSINESS-DECISIONS.md` — BD-021 documented
- `supabase/migrations/20250715000001_m2e_products_events.sql` — products + events tables + seed
- `app/(admin)/admin/products/page.tsx` — inline price/active editing
- `app/(admin)/admin/events/page.tsx` — inline date/capacity/price/active editing
- `app/api/admin/products/route.ts` — GET + PATCH (auth-gated)
- `app/api/admin/events/route.ts` — GET + PATCH (auth-gated)

### Hotfix
- Moved all admin sub-pages under `app/(admin)/admin/` (route collision fix)
- Moved login to `app/admin/login/` (outside sidebar layout)

---

## Database Changes
Migration `20250715000001_m2e_products_events.sql` applied via `supabase db push`.

Tables created:
- `products` — RLS: service_role full + anon read active
- `events` — RLS: service_role full + anon read active

Seeded: 14 products, 2 events

---

## TypeScript
`tsc --noEmit` — exit 0 after each sub-phase and after hotfix.

---

## Gaps Resolved

| Gap ID | Title | Resolution |
|---|---|---|
| GAP-004 | Cart state is ephemeral | localStorage-backed useCart hook |
| GAP-012 | CartItem.customNote defined but no UI | textarea on customizable ProductCard |
| GAP-008 | stripePriceId defined but never used | DEFERRED to M7 per BD-021 |

---

## Phase Status
COMPLETE — pending Product Owner acceptance
