# DEVELOPMENT ROADMAP
Status: UPDATED — 2025-07-15
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Current SHA: 1b03fec
Branch: main
Owner: Minister LaTonya Taylor / Definitely-Chosen Ministries LLC

---

## Objective and Priorities
Bring Definitely-Chosen Ministries from a UI-complete but functionally incomplete state to a fully operational platform where all user-facing forms transmit data, orders trigger fulfillment actions, the operator can manage content without code deployments, and all new ministry pages are fully wired end-to-end.

---

## Milestones and Phase Queue

| Phase ID | Objective | Gap IDs | Status | Authorization | Report |
|---|---|---|---|---|---|
| M0 | Governance foundation | All | COMPLETE | PO approved 2025-07-15 | docs/reports/PHASE-M0-GOVERNANCE.md |
| M1 | Security + data integrity + email wiring | GAP-003,005,006,007,009,010,011,014,016,017,024,025 | COMPLETE | PO authorized 2025-07-15 | docs/reports/PHASE-M1-REPORT.md |
| M2 | Database + persistence + admin foundation | GAP-004,008,012,013 | COMPLETE | PO authorized 2025-07-15 | docs/reports/PHASE-M2-REPORT.md |
| M3 | SEO / GEO foundation | GAP-015,018,019,020,021 | COMPLETE | PO authorized 2025-07-15 | docs/reports/PHASE-M3-REPORT.md |
| M4 | Ministry operations (prayer, speaking, testimonials) | — | COMPLETE | PO authorized 2025-07-15 | docs/reports/PHASE-M4-REPORT.md |
| M5 | Operational workflow completion + gap fixes | GAP-001,002,024 | COMPLETE | PO authorized 2025-07-15 | docs/reports/PHASE-M5-REPORT.md |
| M6 | UI Expansion + New Pages + Header Redesign | GAP-026,027,028 | IN PROGRESS | PO authorized (session) 2025-07-15 | docs/reports/PHASE-M6-REPORT.md (pending) |
| M7 | Admin completion for new pages | — | PROPOSED | Pending | TBD |
| M8 | Production readiness + launch | All remaining NFRs | PROPOSED | Pending | TBD |

---

## M6 — UI Expansion Detail

### Completed
- /devotionals page + subscribe API + DB migration
- /prayer-card page + API + DB migration (email/SMS/mail delivery)
- /donate page + Stripe Checkout API
- /about profile photo (full-height portrait layout)
- /ministry embellished service cards, greeting card form removed
- SiteHeader redesigned (split nav, centered logo, gold accent line, glass scroll)
- MobileNavigation redesigned (full-screen overlay, staggered links)
- SiteFooter redesigned (4-column, 4 social icons)
- Navigation updated (Devotionals, Prayer Request added)
- Stripe API version fix (2026-10-28.endive)

### Remaining (M6 → M7)
See CURRENT-PHASE.md for full task list per page.

---

## M7 — Admin Completion for New Pages (PROPOSED)

| Task | Page | Priority |
|---|---|---|
| Admin page: /admin/devotionals (create/edit/publish) | /devotionals | HIGH |
| Admin page: /admin/devotional-subscribers | /devotionals | MEDIUM |
| Admin page: /admin/prayer-cards (view + status workflow) | /prayer-card | HIGH |
| Admin page: /admin/donations (view donation history) | /donate | MEDIUM |
| API: /api/admin/devotionals (GET, POST, PATCH, DELETE) | /devotionals | HIGH |
| API: /api/admin/prayer-cards (GET, PATCH status) | /prayer-card | HIGH |
| Webhook: donation session handling | /donate | HIGH |
| DB: donations table | /donate | HIGH |
| DB: add missing columns to prayer_card_requests | /prayer-card | MEDIUM |
| Email: donation confirmation via Resend | /donate | HIGH |
| Metadata: add to /devotionals, /prayer-card, /donate | All new pages | MEDIUM |
| Sitemap: add /devotionals, /donate, /prayer-card | sitemap.ts | LOW |
| JSON-LD: Article schema for devotionals | /devotionals | LOW |
| JSON-LD: DonateAction schema | /donate | LOW |

---

## M8 — Production Readiness (PROPOSED)

| Task | Priority |
|---|---|
| Switch Stripe keys to live (test → production) | CRITICAL |
| Set NEXT_PUBLIC_SITE_URL to production domain | CRITICAL |
| Run all Supabase migrations on production DB | CRITICAL |
| Upload digital download files to Supabase Storage | CRITICAL |
| WCAG 2.2 AA accessibility audit | HIGH |
| Core Web Vitals audit | HIGH |
| Security audit (rate limiting, RLS verification) | HIGH |
| Update YouTube + TikTok social URLs | MEDIUM |
| Analytics integration (GAP-015) | MEDIUM |
| Teaching page content (GAP-021) | LOW |
| /speaking dedicated page | LOW |

---

## Dependency Map

```
M0 (Governance) — BLOCKS ALL
  └── M1 (Security + Email) — COMPLETE
        ├── M2 (Database + Admin) — COMPLETE
        │     ├── M3 (SEO/GEO) — COMPLETE
        │     ├── M4 (Ministry Operations) — COMPLETE
        │     ├── M5 (Workflow Completion) — COMPLETE
        │     └── M6 (UI Expansion) — IN PROGRESS
        │           └── M7 (Admin for New Pages) — PROPOSED
        └── M8 (Production Readiness) — needs M7
```

---

## Owner Decisions Still Open

| Decision | Blocks | Reference |
|---|---|---|
| Production domain confirmed? | M8 | BD-020 |
| Stripe live keys ready? | M8 | — |
| YouTube channel handle | Footer social link | — |
| TikTok handle | Footer social link | — |
| Teaching content ready? | GAP-021 | BD-021 |
| /speaking dedicated page needed? | M7 | — |
| Customer accounts required? | M8+ | BD-019 |
| Amazon product links | M8+ | BD-013 |

---

## Decision and Revision Log

| Date | Change | Affected Phases |
|---|---|---|
| 2025-07-15 | Initial roadmap from M0 governance audit | All |
| 2025-07-15 | M6 added: UI expansion, new pages, header redesign | M6, M7, M8 |
| 2025-07-15 | M7 added: admin completion for new pages | M7, M8 |
| 2025-07-15 | M8 renamed from M7: production readiness | M8 |
| 2025-07-15 | Donation processing moved from "deferred indefinitely" to M6 (implemented via Stripe) | M6 |
