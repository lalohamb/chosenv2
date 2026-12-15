# CURRENT PHASE
Phase ID/title: M3 — SEO / GEO Foundation
Status: IN PROGRESS
Owner authorization reference and date: PO authorized M3 2025-07-15
Roadmap revision: DEVELOPMENT-ROADMAP.md (approved 2025-07-15)
Starting branch/SHA: governance/onboarding / 3bca5de

---

## Scope
Objective: Ensure the site is correctly indexed by search engines and AI crawlers. Add sitemap, robots.txt, canonical URLs, complete per-page metadata, and JSON-LD structured data on all public pages.

Requirement IDs: NFR-007, NFR-008, NFR-009, NFR-010
Gap IDs: GAP-018, GAP-019, GAP-020
Architecture invariants: No UI changes; metadata only; /admin/* must be noindex; /api/* must be excluded from sitemap and robots
Allowed files:
- app/sitemap.ts (new)
- app/robots.ts (new)
- app/layout.tsx (metadataBase + global OG defaults)
- app/page.tsx (metadata + JSON-LD)
- app/about/page.tsx (metadata + JSON-LD)
- app/contact/page.tsx (metadata)
- app/events/page.tsx (metadata + JSON-LD)
- app/ministry/page.tsx (metadata + JSON-LD)
- app/resources/page.tsx (metadata + JSON-LD)
- app/shop/page.tsx (metadata + JSON-LD)
- app/shop/success/page.tsx (noindex)
- app/teaching/page.tsx (metadata)
- app/admin/login/page.tsx (noindex)
Exclusions: No UI changes; no new pages; no analytics scripts; no Google Calendar
STOP conditions: Any UI change; any file outside allowed list

---

## Implementation Steps

### M3A — robots.txt + sitemap (COMPLETE)
1. -> app/robots.ts — disallow /admin, /api/, /shop/success
2. -> app/sitemap.ts — 8 public routes with priority + changeFrequency

### M3B — metadataBase + global defaults (COMPLETE)
3. -> app/layout.tsx — metadataBase, title template, keywords, twitter card, OG defaults

### M3C — per-page metadata + JSON-LD (COMPLETE)
4. -> app/page.tsx — metadata + Organization + WebSite JSON-LD
5. -> app/about/page.tsx — metadata + Person JSON-LD
6. -> app/contact/page.tsx — metadata + canonical
7. -> app/events/page.tsx — metadata + Event JSON-LD array
8. -> app/ministry/page.tsx — metadata + LocalBusiness JSON-LD
9. -> app/resources/page.tsx — metadata + ItemList JSON-LD
10. -> app/shop/page.tsx — metadata + canonical
11. -> app/shop/success/page.tsx — noindex
12. -> app/teaching/page.tsx — metadata + canonical
13. -> app/admin/login/page.tsx — noindex

---

## Recovery Checkpoint
Last verified step: M3C step 13 complete — M3 COMPLETE
Changed files: app/robots.ts, app/sitemap.ts, app/layout.tsx, app/page.tsx, app/about/page.tsx, app/contact/page.tsx, app/events/page.tsx, app/ministry/page.tsx, app/resources/page.tsx, app/shop/page.tsx, app/shop/success/page.tsx, app/teaching/page.tsx, app/admin/login/page.tsx
Last command/results: tsc --noEmit — exit 0
Remaining steps: None. M3 complete. M4 pending PO authorization.
Blockers: None
Next safe action: M3 closeout → authorize M4
Report path: docs/reports/PHASE-M3-REPORT.md (pending)
Last updated: 2025-07-15
