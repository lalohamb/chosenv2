# SEARCH DISCOVERABILITY MATRIX
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Evidence paths: app/ (all routes), public/, next.config.ts, docs/audit-raw/search-discoverability.txt

---

| Route | Public/Private | Auth Required | Index Policy | Canonical | Sitemap Eligible | title | description | OG | Structured Data | SEO/GEO IDs | Evidence / Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| / | Public | No | Index (approved) | ❌ absent | Yes | ✓ | ✓ | ✓ | ❌ none | SEO-001–006, GEO-001 | OPEN |
| /about | Public | No | Index (approved) | ❌ absent | Yes | ✓ | ✓ | ❌ | ❌ none | SEO-001–006, GEO-001 | OPEN |
| /ministry | Public | No | Index (approved) | ❌ absent | Yes | ❌ | ❌ | ❌ | ❌ none | SEO-001–006 | OPEN |
| /teaching | Public | No | Index (approved) | ❌ absent | Yes (when content exists) | ❌ | ❌ | ❌ | ❌ none | SEO-001–006, GAP-021 | OPEN |
| /events | Public | No | Index (approved) | ❌ absent | Yes | ❌ | ❌ | ❌ | ❌ none | SEO-001–006, GEO-001 | OPEN |
| /resources | Public | No | Index (approved) | ❌ absent | Yes | ✓ | ✓ | ❌ | ❌ none | SEO-001–006, GEO-001 | OPEN |
| /contact | Public | No | Index (approved) | ❌ absent | Yes | ❌ | ❌ | ❌ | ❌ none | SEO-001–006 | OPEN |
| /shop | Public | No | Index (approved) | ❌ absent | Yes | ✓ | ✓ | ❌ | ❌ none | SEO-001–006, GEO-001 | OPEN |
| /shop/success | Public | No | ❌ Should be noindex | ❌ absent | No | ❌ | ❌ | ❌ | N/A | SEO-007 | OPEN — noindex missing |
| /api/checkout | Public | No | ❌ Should be excluded | N/A | No | N/A | N/A | N/A | N/A | SEO-004 | OPEN — not in robots.txt |
| /api/webhook | Public | Stripe sig | ❌ Should be excluded | N/A | No | N/A | N/A | N/A | N/A | SEO-004 | OPEN — not in robots.txt |

---

## Notes
- No robots.txt exists — /api/* routes are not excluded from crawlers. ❌ GAP-018.
- No sitemap.xml exists — all eligible routes are undiscoverable via sitemap. ❌ GAP-018.
- "Index Policy" reflects intent; actual indexing is UNKNOWN — no Search Console data available.
- /shop/success should have noindex to prevent indexing of the transactional confirmation page.
- /api/* routes should be excluded via robots.txt Disallow rules.
- Canonical URLs absent on all routes. ❌ GAP-020.
- Structured data absent on all routes. ❌ GAP-019.
- All rows require owner approval before indexing intent is considered confirmed.
