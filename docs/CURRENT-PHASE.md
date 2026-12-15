# CURRENT PHASE
Phase ID/title: M5 — Operational Workflow Completion + Gap Fixes
Status: IN PROGRESS
Owner authorization reference and date: PO authorized M5 2025-07-15
Roadmap revision: DEVELOPMENT-ROADMAP.md (approved 2025-07-15)
Starting branch/SHA: governance/onboarding / dc9b982

---

## Scope
Objective: Complete admin operational workflows (card order status, speaking inquiry status), add public testimonial submission, fix three open data bugs (GAP-001, GAP-002, GAP-024).

Note: M5 greeting card payment (BD-006, BD-008) deferred until owner answers fulfillment model and pricing questions.

Gap IDs: GAP-001, GAP-002, GAP-024
Architecture invariants: No UI redesign; all DB writes via service role; RLS enforced
Allowed files:
- app/api/admin/cards/route.ts (new — status update)
- app/api/admin/speaking/route.ts (new — status update)
- app/(admin)/admin/cards/page.tsx (add status toggle)
- app/(admin)/admin/speaking/page.tsx (add status toggle)
- components/home/TestimonialsSection.tsx (wire to DB)
- app/api/testimonials/route.ts (already exists)
- data/events.ts (fix GAP-001 price/isFree)
- app/api/checkout/route.ts (fix GAP-002 metadata)
- app/events/page.tsx (fix GAP-024 attendees string→number)
- app/api/events/register/route.ts (already handles number)
Exclusions: No payment for cards; no new pages; no UI redesign
STOP conditions: Any file outside allowed list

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

---

## Recovery Checkpoint
Last verified step: M5C step 8 complete — M5 COMPLETE
Changed files: app/api/admin/cards/route.ts, app/api/admin/speaking/route.ts, app/(admin)/admin/cards/page.tsx, app/(admin)/admin/speaking/page.tsx, components/home/TestimonialsSection.tsx, data/events.ts, app/api/checkout/route.ts, app/events/page.tsx
Last command/results: tsc --noEmit — exit 0
Remaining steps: None. M5 complete. M6 pending PO authorization + BD-013, BD-014, BD-019 answers.
Blockers: M6 blocked on BD-013 (Amazon), BD-014 (Dot Card), BD-019 (customer accounts)
Next safe action: M5 closeout → owner answers BD-013/014/019 → authorize M6
Report path: docs/reports/PHASE-M5-REPORT.md (pending)
Last updated: 2025-07-15
