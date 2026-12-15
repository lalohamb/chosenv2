# CURRENT PHASE
Phase ID/title: M4 — Ministry Operations
Status: IN PROGRESS
Owner authorization reference and date: PO authorized M4 2025-07-15
Roadmap revision: DEVELOPMENT-ROADMAP.md (approved 2025-07-15)
Starting branch/SHA: governance/onboarding / c50452c

---

## Scope
Objective: Wire ministry-specific workflows — prayer requests, speaking inquiries, and testimonials — to real backends with operator notification and admin visibility.

Requirement IDs: FR-013
Gap IDs: none new — extends M1 form infrastructure
Architecture invariants: All DB writes via service role; RLS enforced; prayer requests confidential by default (BD-011 assumption)
Allowed files:
- supabase/migrations/ (new migration)
- app/api/prayer/route.ts (new)
- app/api/speaking/route.ts (new)
- app/api/testimonials/route.ts (new)
- app/(admin)/admin/prayer/page.tsx (new)
- app/(admin)/admin/speaking/page.tsx (new)
- app/(admin)/admin/testimonials/page.tsx (new)
- app/(admin)/admin/layout.tsx (add nav links)
- lib/email/resend.ts (add prayer + speaking email functions)
- app/contact/page.tsx (route prayer/speaking subjects to dedicated APIs)
Exclusions: No UI redesign; no public prayer wall (BD-011 unanswered — confidential by default); no payment for speaking
STOP conditions: Any file outside allowed list; public prayer wall without BD-011 answer

---

## Implementation Steps

### M4A — DB migration (COMPLETE)
1. -> supabase/migrations/20250715000002_m4a_ministry_operations.sql
   Tables: prayer_requests, speaking_inquiries, testimonials + RLS
   Seeded: 6 existing testimonials as approved

### M4B — API routes (COMPLETE)
2. -> app/api/prayer/route.ts
3. -> app/api/speaking/route.ts
4. -> app/api/testimonials/route.ts
5. -> app/api/admin/testimonials/route.ts (GET + PATCH approve/revoke)

### M4C — Email functions (COMPLETE)
6. -> lib/email/resend.ts: sendPrayerRequestNotification, sendSpeakingInquiryNotification

### M4D — Contact form subject routing (COMPLETE)
7. -> app/contact/page.tsx: Prayer Request → /api/prayer, Speaking → /api/speaking

### M4E — Admin views (COMPLETE)
8. -> app/(admin)/admin/prayer/page.tsx
9. -> app/(admin)/admin/speaking/page.tsx
10. -> app/(admin)/admin/testimonials/page.tsx (approve/revoke toggle)
11. -> app/(admin)/admin/layout.tsx: Prayer, Speaking, Testimonials added to nav
12. -> app/(admin)/admin/page.tsx: 3 new counts on dashboard

---

## Recovery Checkpoint
Last verified step: M4E step 12 complete — M4 COMPLETE
Changed files: supabase/migrations/20250715000002_m4a_ministry_operations.sql, app/api/prayer/route.ts, app/api/speaking/route.ts, app/api/testimonials/route.ts, app/api/admin/testimonials/route.ts, lib/email/resend.ts, app/contact/page.tsx, app/(admin)/admin/prayer/page.tsx, app/(admin)/admin/speaking/page.tsx, app/(admin)/admin/testimonials/page.tsx, app/(admin)/admin/layout.tsx, app/(admin)/admin/page.tsx
Last command/results: tsc --noEmit — exit 0
Remaining steps: None. M4 complete. M5 pending PO authorization.
Blockers: None
Next safe action: M4 closeout → authorize M5
Report path: docs/reports/PHASE-M4-REPORT.md (pending)
Last updated: 2025-07-15
