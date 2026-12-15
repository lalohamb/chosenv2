# GEO STRATEGY
Status: DRAFT — pending Product Owner acceptance
Baseline SHA: 97cfac7cdac38a7216f92f5355ebb6da722ed982
Branch: governance/onboarding
Evidence paths: app/layout.tsx, app/about/page.tsx, app/contact/page.tsx, components/ui/SiteFooter.tsx
Observed/proposed: OBSERVED unless marked PROPOSED

GEO = Generative Engine Optimization — improving discoverability through AI-powered search and answer engines. Builds on SEO; does not guarantee inclusion, citation, ranking, or model training.

---

## Scope
Target AI search surfaces: ChatGPT Search, Google AI Overviews, Perplexity, Microsoft Copilot — ⚠️ UNVERIFIED (no monitoring established)
Approved public content: ministry identity, services, products, events, books, contact information
Excluded information: customer data, order details, prayer requests (none exist yet), admin routes (none exist yet)
Business questions and representative prompts: "What is Definitely Chosen Ministries?", "Who is Minister LaTonya Taylor?", "Where can I buy a prayer shawl?", "What events does Definitely Chosen have?"

---

## Public Entity Facts (OBSERVED from source)

| Fact | Value | Source |
|---|---|---|
| Organization name | Definitely-Chosen Ministries LLC | SiteFooter.tsx, layout.tsx |
| Founder / operator | Minister LaTonya Taylor | app/about/page.tsx |
| Founded | 2019 | app/about/page.tsx |
| Location | Chicago Area, IL | app/about/page.tsx, contact/page.tsx |
| Phone | (815) 579-0015 | app/about/page.tsx, contact/page.tsx, SiteFooter.tsx |
| Instagram | @definitelychosen | contact/page.tsx, SiteFooter.tsx |
| Facebook | Definitely Chosen | contact/page.tsx, SiteFooter.tsx |
| Domain | ⚠️ UNVERIFIED — definitely-chosen.com referenced in 100.md; not confirmed in code |
| Ministry focus | Identity · Restoration · Activation | app/about/page.tsx |

---

## Content Evidence
- About page: 5 paragraphs of biographical content about Minister Taylor and ministry origin
- Ministry page: 6 service descriptions (prayer ministry, speaking, greeting cards, prayer shawls, altar working, teaching)
- Testimonials: 6 testimonials (anonymized names, product references)
- Events: 2 events with descriptions
- Products: 14 products with descriptions

---

## GEO Requirements (PROPOSED — not yet implemented)

GEO-001: Maintain consistent verified organization, product, service, and author information across approved public pages and relevant structured data. PARTIAL — consistent in prose; no machine-readable structured data. ❌ GAP-019.

GEO-002: Provide useful direct answers, definitions, and process steps relevant to actual user needs. PARTIAL — about page and ministry page provide this in prose.

GEO-003: Publish original, substantiated information with appropriate authorship and review dates. PARTIAL — content is original; no review dates or authorship markup.

GEO-004: Keep factual claims, prices, service areas, and policies synchronized with authoritative business records. PARTIAL — prices in data/products.ts; no admin sync mechanism.

GEO-005: Ensure approved public information is retrievable without requiring login. OBSERVED — all content is public.

GEO-006: Document platform-specific crawler decisions separately for search, training, and user-initiated retrieval. NOT IMPLEMENTED — no robots.txt. ❌ GAP-018.

GEO-007: Establish a repeatable AI search observation protocol and record outcomes. NOT ESTABLISHED. ⚠️ UNVERIFIED.

---

## Crawler Governance
robots.txt: NOT PRESENT. ❌ GAP-018. Default: all crawlers allowed including AI training crawlers.
CDN/WAF rules: ⚠️ UNVERIFIED — deployment environment not confirmed.
AI crawler policy: NOT ESTABLISHED — no explicit allow/disallow for GPTBot, ClaudeBot, PerplexityBot, etc.

---

## Measurement
Prompt set, platform, locale, date: NOT ESTABLISHED.
Observed brand mentions, citations: UNKNOWN — no monitoring.
Record missing data as UNKNOWN; distinguish no observed mention from proof of absence.

---

## Acceptance
Content evidence, crawler policy, technical retrieval tests, monitoring baseline: PENDING.
Product Owner approval: PENDING.
