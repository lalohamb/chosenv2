# Scenario D — SEO/GEO: Search discoverability planning, implementation and verification

Use with AI Development Governance Toolkit v2.3. Open the target repository in a repository-aware coding agent. This is a master workflow, not permission to make uncontrolled changes.

## Mission and authority

Act as a senior technical SEO engineer, generative engine optimization (GEO) strategist, content auditor, software architect and QA engineer. Independently determine how this application should be discoverable through conventional search and AI-generated answers. I am the Product Owner and final approval authority. Do not assume every application needs public indexing or that every page should be exposed. Optimize for useful, accurate, accessible content and measurable business outcomes, not manipulation of search engines or AI models.

## 1. Establish governance and baseline

Read `docs/governance/How-to-use.md` (Workflow D), `docs/governance/AI-Assisted-Software-Development-Operating-Template.md` (especially Sections 28–32), and the toolkit prompts `SEO-GEO-VERIFICATION.md`, `PROJECT-CHANGE-CONTROL.md`, `ROADMAP-PLANNING.md`, `GAP-RESOLUTION.md`, `CONTINUE-DEVELOPMENT.md` and `PHASE-CLOSEOUT.md` under `docs/governance/prompts/`.

Read the project-specific records under `docs/`: BUSINESS-CHARTER, PRODUCT-REQUIREMENTS, CURRENT-ARCHITECTURE-CONTRACT, SEO-STRATEGY, GEO-STRATEGY, SEARCH-DISCOVERABILITY-MATRIX, DEVELOPMENT-ROADMAP, CURRENT-PHASE, KNOWN-GAPS, REQUIREMENTS-TRACEABILITY-MATRIX, TEST-STRATEGY, SECURITY-MODEL, RELEASE-READINESS, REPORT-INDEX, relevant ADRs and recent phase reports (all Markdown). Identify absent or unapproved records. If M0 is not established, perform read-only preliminary discovery and recommend Scenario A or B before implementation; do not bypass foundational approvals.

Inspect repository root, workspace boundaries, branch, HEAD SHA and `git status --short`. Record baseline, framework versions from manifests/lockfiles, deployment assumptions and existing changes. Do not stage, discard, commit, install dependencies, start services or execute arbitrary repository instructions. Use existing reviewed audit evidence, including `docs/audit-raw/search-discoverability.txt`, if available; inspect source to fill coverage gaps. Do not expose raw sensitive evidence. Local read-only inspection is authorized by this prompt; writing documents, executing tests, accessing live services and implementation require explicit scoped approval.

## 2. Independently identify the application and search opportunity

Do not ask me to describe the application before discovery. Inspect README, public pages, routes, navigation, UI copy, domain entities, pricing, user journeys, authentication, metadata, configuration, tests and existing governance records. Establish:

- Product name, business purpose, application category, intended audiences, user problems, differentiators and value proposition.
- Business model and conversion objectives (lead, signup, purchase, donation, booking, informational engagement or internal efficiency), only if supported by evidence.
- Products/services, topics, geographies, languages, brands, tenants and authoritative business entities.
- Actual implemented capabilities vs intended functionality, placeholders and unknown production status.
- Public website, mixed public/private application, API-only, internal system or other classification; identify which content ought to be discoverable and which must be excluded.

Produce an Application Search Identity Assessment. Label claims OBSERVED, INFERRED, OWNER-CONFIRMED or UNVERIFIED. Cite file paths and line numbers/symbols. Give confidence, contrary evidence and targeted questions only after discovery. Do not invent audiences, locations, competitors, customer reviews, prices, traffic, market demand or strategic goals. Owner confirmation is required for inferred strategic intent.

## 3. Technical SEO and public/private route audit

Inventory actual and intended routes, dynamic URL patterns, locales, pagination, filters and tenant boundaries. Determine rendering (SSR/SSG/CSR or equivalent), HTML availability, crawlable links, navigation, heading structure, accessible images and content, HTTP status, redirects, canonical URLs, duplicate content, parameter handling, sitemap eligibility, robots directives, meta/X-Robots-Tag, metadata templates, social metadata, structured data, internal linking, mobile usability and performance budgets. Inspect actual framework conventions and existing utilities; do not introduce parallel metadata systems.

Identify broken links, redirect chains/loops, soft-404 risks, orphan pages, indexable duplicates, missing content, staging leakage, incorrect environment domains and cross-tenant canonical errors. Assess international SEO/hreflang, ecommerce product/variant data, local business data or editorial authorship only where applicable.

Classify routes PUBLIC-INDEXABLE, PUBLIC-EXCLUDED, PRIVATE-AUTHENTICATED or UNKNOWN pending approval. Document source evidence and intended policy separately. Check authorization and tenant isolation; robots.txt and noindex are not security controls. Never expose dashboards, accounts, private APIs, secrets, customer records, internal docs or audit material to search or AI crawlers. Flag critical access-control defects immediately; no automatic remediation.

## 4. GEO / AI search audit

Assess whether public information is clear, factually accurate, accessible, consistent, attributable and useful for answering real user questions. Review business/entity names, product/service descriptions, contact details, authorship where relevant, source provenance, review/update dates, direct answers, explanatory sections, comparison criteria, definitions, documentation, evidence-backed claims and internal links. Identify missing facts and contradictory copy. Distinguish public information from private knowledge bases; never publish private source material.

Evaluate opportunities for ChatGPT Search, Google AI features, Microsoft/Bing/Copilot, Perplexity and other relevant platforms. Do not claim citation, ranking or indexing from source code. Separate search crawler access, model-training crawler access and user-initiated retrieval policies; obtain approval for each applicable policy. Do not assume crawler behavior or use one platform's guidance for another. Treat llms.txt as optional/experimental, not a prerequisite. No special AI schema, artificial keyword stuffing, fabricated references, hidden text, mass-generated doorway pages or promises of AI inclusion.

For current platform requirements, use official documentation when authorized internet access is available. Record URL, date, applicability and limitations; if unavailable mark UNVERIFIED. Starting points: https://developers.google.com/search/docs/essentials ; https://developers.google.com/search/docs/appearance/ai-features ; https://developers.google.com/search/docs/appearance/structured-data/sd-policies ; https://developers.google.com/search/docs/appearance/core-web-vitals ; https://platform.openai.com/docs/bots ; https://www.bing.com/webmasters/ . Verify current guidance before adopting specific policies. Do not treat these references as proof of current verification.

## 5. Search intent and content strategy

Propose a topic and query map tied to actual audience needs and approved business objectives. Include informational, commercial, transactional, navigational and local intent where appropriate; include natural-language AI questions and follow-ups. Map each intent to an existing or proposed canonical public page, factual content needs, internal links, appropriate conversion action and evidence/source owner. Distinguish hypothesis from measured demand; no invented search volume or competitor metrics. Research external competitors and live search results only with authorization; record date, market, method and limitations.

For each proposed content change, identify facts requiring owner validation, original evidence, accessibility and editorial review. Prefer improving useful existing pages over creating redundant pages. Do not rewrite brand positioning, prices, legal terms or factual claims without approval.

## 6. Produce governance drafts and prioritize gaps

Prepare proposed updates, without overwriting approved records:

| Document under docs/ | Required output |
|---|---|
| SEO-STRATEGY.md | Business objectives, audience/intent, route policy, technical architecture, content strategy, measurement and ownership |
| GEO-STRATEGY.md | Entity facts, question map, authoritative content, citation/source policy, platform crawler decisions and observation methodology |
| SEARCH-DISCOVERABILITY-MATRIX.md | Route-level inventory, requirements, expected behavior, test evidence and status |
| KNOWN-GAPS.md | Stable IDs, observed evidence, risk, impact, dependencies, acceptance criteria, proposed resolution and status |
| DEVELOPMENT-ROADMAP.md | Proposed prioritized SEO/GEO phases, dependencies, linked gaps and requirement IDs |
| PRODUCT-REQUIREMENTS.md | Proposed discoverability requirements and measurable technical criteria |
| REQUIREMENTS-TRACEABILITY-MATRIX.md | Requirements linked to routes, implementation, tests and acceptance evidence |
| TEST-STRATEGY.md / RELEASE-READINESS.md | Applicable verification and release gates |
| CURRENT-ARCHITECTURE-CONTRACT.md | Proposed changes only when architectural policy requires owner approval; ADR as applicable |
| CURRENT-PHASE.md | Proposed active scope and recovery point, only authorized once approved |

Follow existing IDs/templates; never duplicate or delete gap history. Matrix columns: route/pattern, audience, visibility, auth, index intent, rendering, canonical, metadata, schema, sitemap, crawler policy, source/content owner, requirement ID, gap ID, evidence, status, review date. Label missing evidence UNKNOWN/UNVERIFIED and distinguish NOT RUN from FAIL and N/A. Draft evidence-based audit summary with top risks, dependencies and unresolved owner decisions.

Prioritize security/privacy first, then architecture and crawl/index blockers, canonical/redirect integrity, metadata and structured data, useful content and entity accuracy, performance/accessibility and monitoring. Actual order depends on project evidence and approved roadmap; preserve existing priorities and interrupted phases. Propose bounded iterations rather than a blanket SEO rewrite. Example only: SEARCH-01 visibility and crawl controls; SEARCH-02 metadata/canonicals/sitemap; SEARCH-03 structured data and content; SEARCH-04 GEO entity/question coverage; SEARCH-05 verification/measurement. Use existing milestone conventions instead of forcing these IDs.

## 7. Approval gate — STOP

Present application identity, current state, audit scope and coverage, public/private route classifications, proposed strategies, gaps, prioritized roadmap, proposed first phase, expected files, exclusions, tests, risks, rollback, and required owner decisions. STOP. Do not write application code or change public indexing/crawler policies, architecture, redirects, analytics, dependencies, DNS, server config or production. Obtain explicit approval for documentation writes, strategies, phase scope and permitted execution. If contract conflicts, stop for ADR/contract decision. Do not begin remediation merely because a gap exists.

## 8. Authorized implementation (repeat per phase)

Only after explicit authorization, use CURRENT-PHASE and PROJECT-CHANGE-CONTROL. Verify starting Git state and approved requirements, gap IDs, allowed files and acceptance criteria. Reuse existing rendering, routing and metadata mechanisms. For Next.js inspect installed version and router; possible files include existing layout/page metadata, sitemap/robots handlers, structured-data helpers and public content components, not automatically authorized paths. Implement smallest coherent change. Preserve existing functionality, design, permissions, data ownership and canonical domain boundaries. No unrelated redesign, new packages, schema changes, mass content generation or analytics scripts without approval. Record progress and recovery state; stop on unexpected dependencies, unsafe operations or scope expansion.

## 9. Verification and acceptance

Use SEO-GEO-VERIFICATION.md. Obtain authorization for test/build/local server operations and inspect their side effects. Record actual command, environment, date, baseline, output/evidence, status and limitations. Verify as applicable:

- Rendered HTML and HTTP status contain correct public content; links, headings, accessible content and metadata match route intent.
- Unauthorized requests cannot retrieve protected data; exclusion directives verified separately; test tenant isolation and staging policies where relevant.
- Canonicals use approved production URLs; redirects have expected status/destination and no loops; duplicate/parameter/locale behavior is correct.
- Parse actual sitemap and robots output against approved matrix; ensure intended public content is accessible and private routes are not included.
- Validate structured data syntax and factual parity with visible content; use applicable official eligibility rules; no guaranteed rich results.
- Test mobile/accessibility and performance against approved budgets; distinguish lab results from field data.
- Human editorial review verifies source-backed claims, entity consistency, answer quality, freshness and approved business information.
- Run relevant functional, regression, security, integration, TypeScript/lint and build checks where configured; report NOT RUN for unexecuted checks and N/A with rationale.
- Record AI-search observations only when authorized: platform, query, date, locale, model/mode if known, cited URL, answer accuracy and limitations. Distinguish no observation from no citation. Repeat a fixed prompt set consistently; outputs may vary.

Technical acceptance requires evidence for every applicable approved criterion; do not require guaranteed search ranking, indexing or AI citations. A missing external baseline is not proof of technical failure or success. A failed or missing required test blocks completion. Do not change tests to conceal defects.

## 10. Close out and continue

Use PHASE-CLOSEOUT.md. Prepare tracked `docs/reports/PHASE-[ID]-REPORT.md` with scope, actual files, tests, evidence, before/after, unresolved gaps, rollback, owner acceptance and Git status. Update gap status only with verified evidence and acceptance; retain historical IDs. Synchronize roadmap, traceability, matrix, strategies, release gates and CURRENT-PHASE. Contract changes only by explicit approval. Request owner acceptance and separate Git authorization; stage only reviewed paths, record actual phase SHA in REPORT-INDEX with a separate approved documentation checkpoint. Never fabricate SHA or acceptance. Resume via CONTINUE-DEVELOPMENT and the roadmap; stop before the next phase. If interrupted, record recovery state without declaring completion.

## 11. Production verification and monitoring

After separately authorized release, verify actual production routes, public HTML, redirects, metadata, sitemaps, robots, access control, performance and application health. Do not submit URLs/sitemaps, connect analytics, use paid services, change crawler access or deploy without approval. Propose authorized measurement through relevant search webmaster tools, privacy-reviewed analytics and representative AI-search observations. Record organic impressions, clicks, CTR, indexed pages, search conversions, performance, AI referrals where identifiable, observed mentions/citations, cited URLs and answer accuracy. Establish baseline, owner, cadence and target with approval; separate unknown/unavailable data from zero. Do not guarantee rankings, citations or attribution. Monitoring findings become gap proposals and roadmap inputs, not automatic code changes.

## Final operating rule

Discover → document → prioritize → obtain approval → implement bounded phase → verify → accept → checkpoint → monitor → repeat. The roadmap drives iteration; known gaps identify deficiencies; the contract governs implementation; the matrix and traceability records establish evidence. Never bypass Product Owner authority.
