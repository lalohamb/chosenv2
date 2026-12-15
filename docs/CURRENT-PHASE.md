# CURRENT PHASE
Phase ID/title: M5 — Operational Workflow Completion + Gap Fixes
Status: COMPLETE
Owner authorization reference and date: PO authorized M5 2025-07-15
Roadmap revision: DEVELOPMENT-ROADMAP.md (approved 2025-07-15)
Starting branch/SHA: governance/onboarding / dc9b982
Closing SHA: 92dffdc

---

## Scope
Objective: Complete admin operational workflows (card order status, speaking inquiry status), add public testimonial submission, fix three open data bugs (GAP-001, GAP-002, GAP-024).

Note: M5 greeting card payment (BD-006, BD-008) deferred until owner answers fulfillment model and pricing questions.

Gap IDs: GAP-001, GAP-002, GAP-024
Architecture invariants: No UI redesign; all DB writes via service role; RLS enforced

---

## Implementation Steps

### M5A — Card order + speaking inquiry status workflows (COMPLETE)
1. -> app/api/admin/cards/route.ts — GET + PATCH status
2. -> app/api/admin/speaking/route.ts — GET + PATCH status
3. -> app/(admin)/admin/cards/page.tsx — status dropdown (pending/in-progress/completed/delivered)
4. -> app/(admin)/admin/speaking/page.tsx — status dropdown (new/reviewed/accepted/declined)

### M5B — Public testimonial submission (COMPLETE)
5. -> components/home/TestimonialsSection.tsx — "Share Your Testimony" toggle form

### M5C — Data bug fixes (COMPLETE)
6. -> data/events.ts — GAP-001: removed price:0 from non-free event, added BD-009 comment
7. -> app/api/checkout/route.ts — GAP-002: metadata.product_ids added to Stripe session
8. -> app/events/page.tsx — GAP-024: attendees typed as number, cast in handleChange

### Build Fixes (COMPLETE — post-M5)
9. Split "use client" pages that exported metadata into server wrapper + client component:
   - app/admin/login/page.tsx + AdminLoginClient.tsx
   - app/contact/page.tsx + ContactClient.tsx
   - app/ministry/page.tsx + MinistryClient.tsx
   - app/events/page.tsx + EventsClient.tsx
10. Removed cacheComponents and partialPrefetching from next.config.ts (conflicted with force-dynamic)
11. Added export const dynamic = "force-dynamic" to app/(admin)/admin/layout.tsx
12. Renamed middleware.ts → proxy.ts via Next.js 16 codemod (function: middleware → proxy)

---

## Recovery Checkpoint
Last verified step: Build fixes complete — dev server starts clean at http://localhost:3000
Changed files: app/api/admin/cards/route.ts, app/api/admin/speaking/route.ts, app/(admin)/admin/cards/page.tsx, app/(admin)/admin/speaking/page.tsx, components/home/TestimonialsSection.tsx, data/events.ts, app/api/checkout/route.ts, app/events/page.tsx, app/admin/login/page.tsx, app/admin/login/AdminLoginClient.tsx, app/contact/page.tsx, app/contact/ContactClient.tsx, app/ministry/page.tsx, app/ministry/MinistryClient.tsx, app/events/EventsClient.tsx, next.config.ts, app/(admin)/admin/layout.tsx, proxy.ts
Last command/results: tsc --noEmit — exit 0; dev server starts clean
Remaining steps: Application walkthrough testing (see TEST-PLAN.md). M6 pending PO authorization + BD-013, BD-014, BD-019 answers.
Blockers: M6 blocked on BD-013 (Amazon), BD-014 (Dot Card), BD-019 (customer accounts)
Next safe action: Complete test walkthrough → M5 closeout report → owner answers BD-013/014/019 → authorize M6
Report path: docs/reports/PHASE-M5-REPORT.md (pending)
Last updated: 2025-07-15
