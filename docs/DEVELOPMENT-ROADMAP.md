# DEVELOPMENT ROADMAP
Status: DRAFT — approved by Product Owner 2025-07-15 (roadmap approval; not phase authorization)
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Owner: Minister LaTonya Taylor / Definitely-Chosen Ministries LLC

---

## Objective and Priorities
Bring Definitely-Chosen Ministries from a UI-complete but functionally incomplete state to a fully operational platform where all user-facing forms transmit data, orders trigger fulfillment actions, and the operator can manage content without code deployments.

Risk tolerance, release targets: ⚠️ UNVERIFIED — owner decision required.

---

## Milestones and Phase Queue

| Phase ID | Objective | Requirement IDs | Gap IDs | Dependencies | Priority / Rationale | Status | Authorization | Acceptance Criteria | Report |
|---|---|---|---|---|---|---|---|---|---|
| M0 | Governance foundation | All | All | None | Foundation — blocks all phases | IN PROGRESS | PO approved 2025-07-15 | All governance docs accepted; M0 report committed | docs/reports/PHASE-M0-GOVERNANCE.md |
| M1 | Security + data integrity + email wiring | FR-006–009, FR-014, FR-016, FR-017, NFR-005, NFR-006 | GAP-003, GAP-005, GAP-006, GAP-007, GAP-009, GAP-010, GAP-011, GAP-014, GAP-016, GAP-017, GAP-024, GAP-025 | M0 accepted; Supabase account; production domain | CRITICAL — active revenue and data loss risks | PROPOSED | Pending | All P0 tests pass; forms transmit data; webhook sends email; price validation enforced; digital delivery works | TBD |
| M2 | Database + persistence + admin foundation | FR-002, FR-004, FR-011, FR-015 | GAP-004, GAP-008, GAP-012, GAP-013, GAP-022, GAP-023 | M1 complete | HIGH — no data survives; operator cannot manage content | PROPOSED | Pending | Database operational with migrations; RLS enabled; admin login works; products/events manageable without code deploy | TBD |
| M3 | SEO / GEO foundation | NFR-007, NFR-008, NFR-009, NFR-010 | GAP-015, GAP-018, GAP-019, GAP-020, GAP-021 | M0 accepted (can run parallel to M2) | MEDIUM — site publicly indexed with incomplete metadata | PROPOSED | Pending | sitemap.xml, robots.txt, canonical URLs, complete metadata, JSON-LD on all public pages; /shop/success noindex; /api/* excluded | TBD |
| M4 | Ministry operations | FR-013 + prayer/speaking/testimonials | — | M2 complete | MEDIUM — ministry workflows not functional | PROPOSED | Pending | Prayer requests, speaking inquiries, testimonials all have working backend workflows | TBD |
| M5 | Greeting card business | FR-006 (full workflow) | — | M2 complete | MEDIUM — card service has no payment or fulfillment | PROPOSED | Pending | Full 10-step card workflow operational with payment and admin management | TBD |
| M6 | Digital engagement | Digital business card, QR, books, media | — | M2 complete | LOW | PROPOSED | Pending | Owner decisions required (BD-013, BD-014, BD-019) | TBD |
| M7 | Production readiness | All NFRs | All remaining | All prior phases | HIGH before launch | PROPOSED | Pending | All P0+P1 tests pass; WCAG 2.2 AA audit; Core Web Vitals; security audit; deployment verified | TBD |

Statuses: PROPOSED, APPROVED, IN PROGRESS, BLOCKED, VERIFICATION, ACCEPTED, DEFERRED, CANCELLED.
An approved roadmap is not authorization to execute a phase. Record explicit phase authorization in CURRENT-PHASE.md.

---

## Dependency Map

```
M0 (Governance) — BLOCKS ALL
  └── M1 (Security + Email) — BLOCKS M2, M4, M5, M6
        ├── M2 (Database + Admin) — BLOCKS M4, M5, M6
        │     ├── M4 (Ministry Operations)
        │     ├── M5 (Greeting Cards)
        │     └── M6 (Digital Engagement)
        └── M3 (SEO/GEO) — can run parallel to M2
  └── M7 (Production Readiness) — needs all prior phases
```

---

## Current Focus
Active phase: M0 (IN PROGRESS — documentation only)
Next proposed phase: M1 (pending M0 acceptance and owner answers to BD-001, BD-020)
Blocked dependencies: M1 requires Supabase account creation (owner action) and production domain confirmation (BD-020)

---

## Owner Decisions Blocking Phases

| Decision | Blocks | Reference |
|---|---|---|
| Legal entity relationship (LLC vs. nonprofit) | M1 financial architecture | BD-001 |
| Production domain and hosting | M1 | BD-020 |
| Supabase account creation | M1 | — |
| Free vs. paid event registration for initial release | M2 | BD-009 |
| Google Calendar sync direction | M3 | BD-010 |
| Prayer wall approval | M4 | BD-011 |
| Physical vs. digital greeting card fulfillment | M5 | BD-006 |
| Customer accounts required? | M6 | BD-019 |
| Amazon commercial relationship | M6 | BD-013 |

---

## Decision and Revision Log

| Date | Change / Rationale | Owner Decision Reference | Affected Phases |
|---|---|---|---|
| 2025-07-15 | Initial roadmap draft from M0 governance audit | PO approved roadmap 2025-07-15 | All |
