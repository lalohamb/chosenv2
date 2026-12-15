# AI-Assisted Software Development Operating Template

## AI-Assisted Software Product Development Template

Version 2.1 — integrated governance onboarding and search discoverability. Start with [How-to-use.md](How-to-use.md).

---

## 0. Project Operating Principle

Every project should have clearly separated lifecycle layers:

```
BUSINESS INTENT
      ↓
PRODUCT REQUIREMENTS
      ↓
SEARCH DISCOVERABILITY REQUIREMENTS (SEO / GEO, where applicable)
      ↓
ARCHITECTURE CONTRACT
      ↓
IMPLEMENTATION
      ↓
TESTS / VERIFICATION
      ↓
RELEASE
```

AI does not determine the architecture dynamically while coding.
AI implements within an architecture that has already been explicitly established.

The governing rule is:

- Business requirements define what the product must accomplish.
- The Architecture Contract defines how the system is allowed to accomplish it.
- Code implements the contract.
- Tests prove the implementation.
- Reports document what happened.
- SEO and GEO are governed product requirements for approved public-facing content, not optional last-minute enhancements. Private systems require an explicit indexing exclusion policy.

---

## 1. Recommended Repository Documentation Structure

For a new project, establish this structure before substantial coding begins:

```
project-root/
│
├── README.md
│
├── package.json
├── .env.example
│
├── docs/
│   │
│   ├── README.md
│   ├── governance/ (toolkit reference and prompts)
│   ├── audit-raw/ (local only; never commit)
│   │
│   ├── CURRENT-ARCHITECTURE-CONTRACT.md
│   │
│   ├── BUSINESS-CHARTER.md
│   ├── PRODUCT-REQUIREMENTS.md
│   ├── DOMAIN-MODEL.md
│   ├── API-CONTRACTS.md
│   ├── SECURITY-MODEL.md
│   ├── SEO-STRATEGY.md
│   ├── GEO-STRATEGY.md
│   ├── SEARCH-DISCOVERABILITY-MATRIX.md
│   ├── TEST-STRATEGY.md
│   ├── ENVIRONMENT-MODEL.md
│   ├── RELEASE-READINESS.md
│   ├── DEVELOPMENT-ROADMAP.md
│   ├── CURRENT-PHASE.md
│   ├── REQUIREMENTS-TRACEABILITY-MATRIX.md
│   ├── KNOWN-GAPS.md
│   ├── REPORT-INDEX.md
│   │
│   ├── decisions/
│   │   ├── ADR-001-....md
│   │   ├── ADR-002-....md
│   │   └── ...
│   │
│   ├── reports/
│   │   ├── PHASE-01-REPORT.md
│   │   ├── PHASE-02-REPORT.md
│   │   └── ...
│   │
│   └── archive/
│       └── superseded-documents/
│
├── src/
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── services/
│   ├── domain/
│   ├── types/
│   └── ...
│
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── contract/
│   ├── regression/
│   └── e2e/
│
├── scripts/
│   └── audit-extract.sh
│
├── migrations/
│
└── fixtures/
    ├── api/
    └── test-data/
```

The exact application folders can vary by framework. The documentation hierarchy should remain stable.

---

## 2. BUSINESS-CHARTER.md

This is the first document.
It should answer why the product exists before discussing frameworks or databases.

Use:

```markdown
# BUSINESS CHARTER

## Product Name

[Name]

## Business Problem

What problem are we solving?

## Target User

Who uses this product?

## Customer Value Proposition

Why would someone use or pay for this?

## Revenue Model

Examples:

- subscription
- transaction fee
- ecommerce margin
- licensing
- lead generation
- advertising
- internal operational savings

## Primary Business Workflows

Example:

Customer discovers product
→ selects product
→ configures product
→ pays
→ fulfillment occurs
→ customer receives product

## Business Owner

Who has final product authority?

## Success Metrics

Examples:

- conversion rate
- monthly recurring revenue
- order completion rate
- lead acceptance rate
- time saved
- support reduction

## Search Discoverability Objectives

Public audience and search intent:
Target markets / languages:
SEO acquisition goals:
GEO / AI search visibility goals:
Business conversion goals:
Baseline, target, measurement owner and review cadence:
Public versus private scope:

## Explicit Non-Goals

What are we deliberately NOT building?

## Future Possibilities

Ideas that are valid but intentionally deferred.
```

That last section is important. It prevents:

> "This would be useful too..."

from quietly becoming part of the current implementation.

---

## 3. PRODUCT-REQUIREMENTS.md

Business objectives become explicit functionality.

```markdown
# PRODUCT REQUIREMENTS

## User Roles

### Customer
Can:
- ...
- ...

Cannot:
- ...

### Administrator
Can:
- ...
- ...

### System
Automatically:
- ...
- ...

## Core Features

### Feature 1

Business purpose:

User flow:

Required data:

Success condition:

Failure behavior:

## Functional Requirements

FR-001:
FR-002:
FR-003:

## Non-Functional Requirements

Performance:

Security:

Reliability:

Accessibility:

Scalability:

Observability:

Search discoverability (SEO / GEO):
- Define applicable requirements with SEO-### and GEO-### identifiers.
- Document approved public routes, excluded routes, metadata, content quality, crawler policy and measurement.
- Reference the search discoverability matrix for acceptance criteria.

## Deferred Features

Feature:
Reason deferred:
Possible future phase:
```

Every significant feature should eventually map to a requirement.

---

## 4. CURRENT-ARCHITECTURE-CONTRACT.md

This is the most important document for controlling AI drift.
It should remain relatively short.
It is not a development diary.
It describes architecture that future AI agents are not allowed to reinterpret silently.

Template:

```markdown
# CURRENT ARCHITECTURE CONTRACT

## Authority

This document defines the current architectural invariants.

When conflicts exist, authority is:

1. CURRENT-ARCHITECTURE-CONTRACT.md
2. current production code
3. current passing tests
4. live-verified external provider behavior
5. current ADRs
6. historical reports

Historical reports do not override this contract.

---

## System Ownership

Application owns:

- ...
- ...

External provider owns:

- ...
- ...

---

## Identity Model

Internal identity:

External identity:

Mapping:

Never use external provider identity directly for:

- ...
- ...

---

## Data Ownership

Authoritative source for:

Customer:
Product:
Price:
Order:
Provider status:

---

## Persistence Rules

What gets persisted?

What is immutable?

What can be updated?

What must never be overwritten?

---

## API Boundaries

Service A:

Purpose:

Authoritative endpoint:

Normalization boundary:

---

## Unknown Data Semantics

UNKNOWN must remain UNKNOWN.

Missing data must never automatically become:

- 0
- false
- true
- available
- unavailable
- active

unless an authoritative source establishes that value.

---

## Pricing Rules

Define pricing ownership.

Define cost semantics.

Define margin semantics.

---

## Security Rules

Authentication:

Authorization:

Secrets:

Server-only operations:

---

## External Provider Rules

Provider responses must be normalized at the integration boundary.

Application code should not depend unnecessarily on provider response shapes.

---

## Failure Rules

Fail open:

Fail closed:

Operator intervention required:

---

## Historical Data

Define immutable snapshots and audit history.

---

## Search Discoverability Invariants

Approved public routes and canonical production origin:
Private / authenticated route protections:
Rendering and metadata ownership:
Canonical URL, sitemap and redirect policy:
Structured data ownership and validation:
Search crawler and AI training crawler policy:
Analytics / consent boundaries:

SEO-STRATEGY.md and GEO-STRATEGY.md govern implementation within this contract. Conflicts require STOP and Product Owner approval. No search optimization may weaken authentication or expose tenant data.

## AI Change Control

Before making code changes:

1. Read this contract.
2. State scope.
3. State files expected to change.
4. Identify applicable invariants.
5. Do not expand scope.
6. UNKNOWN remains UNKNOWN.
7. Provider behavior must not be invented.
8. STOP when requested work conflicts with this contract.
9. Never declare completion while requirements remain incomplete.
```

That document becomes your project constitution.

---

## 5. DOMAIN-MODEL.md

Before writing tables and APIs, identify the domain.

Example:

```
User
 │
 ├── owns Account
 │
 ├── creates Order
 │
 └── manages Preferences

Product
 │
 ├── has Variants
 │
 ├── has Price
 │
 └── maps to ProviderProduct

Order
 │
 ├── contains OrderItems
 │
 ├── contains immutable Snapshot
 │
 └── maps to ProviderOrder
```

Then document each important entity:

```markdown
## Product

Internal ID:
UUID

Owned by:
Application

Mutable:
title
description
price

Immutable:
product UUID

External mappings:
provider_product_id
```

This prevents provider IDs, database IDs, and customer-visible IDs from becoming mixed together later.

---

## 6. API-CONTRACTS.md

For every important external API:

```markdown
# SERVICE

## Purpose

Why the application calls this service.

## Endpoint

GET /...

## Verified

Date:
Environment:

## Request

...

## Actual Response

...

## Application Normalization

ProviderResponse
→ DomainObject

## Pagination

...

## Error Semantics

404:
429:
500:

## Rate Limits

...

## Unknown Fields

...

## Verification Requirement

Any changed endpoint or response contract must be
live-verified before implementation.
```

This would have prevented much of the Printful confusion.
A critical rule should be:

> Never implement an uncertain provider contract based only on AI recollection, old project reports, or TypeScript definitions.

For uncertain behavior:

```
one controlled read-only request
→ capture actual response
→ create fixture
→ write contract test
→ implement adapter
```

---

## 7. Folder / Scaffolding Design

Before implementation, have the AI propose the scaffold.

Example:

```
src/
├── app/
│   ├── api/
│   └── admin/
│
├── domain/
│   ├── products/
│   ├── orders/
│   └── users/
│
├── services/
│   ├── payments/
│   ├── fulfillment/
│   └── email/
│
├── lib/
│   ├── database/
│   ├── auth/
│   └── validation/
│
├── components/
│
└── types/
```

Do not immediately let the agent generate 100 files.
First approve:

```
architecture
→ module boundaries
→ directory structure
→ dependency direction
```

---

## 8. ADR — Architecture Decision Records

Important decisions deserve a tiny permanent record.

Example:

```markdown
# ADR-007 — Store Variant Identity

Status: Accepted

## Problem

External provider variant IDs were being used directly
inside the customer cart.

## Decision

The application will own stable UUID variant identities.

## Architecture

Store Variant UUID
→ Provider Mapping
→ Provider Variant ID

## Reason

- provider neutrality
- stable customer identity
- auditability
- provider migration

## Rejected Alternatives

Use provider ID directly.

Reason rejected:
provider coupling.

## Consequences

Requires server-side provider resolution.
```

ADRs stop future AI agents from "simplifying" deliberate architecture.

---

## 9. Development Phase Template

Every development phase should follow exactly the same lifecycle:

```
DISCOVER
   ↓
BASELINE
   ↓
DESIGN
   ↓
IMPLEMENT
   ↓
TEST
   ↓
VERIFY
   ↓
OPERATOR ACCEPTANCE
   ↓
GIT CHECKPOINT
   ↓
NEXT PHASE
```

Phase file:

```markdown
# PHASE X — NAME

## Objective

Exactly what this phase accomplishes.

## Out of Scope

Explicitly excluded work.

## Starting Baseline

Tests:
TypeScript:
Build:
Git commit:

## Architecture Invariants

Relevant sections from CURRENT-ARCHITECTURE-CONTRACT.

## Expected Files

Files likely to change.

## Implementation

Step 1
Step 2
Step 3

## Tests Required

...

SEO / GEO impact: applicable / not applicable (reason).
Search requirement IDs, affected routes, baseline, tests and acceptance evidence:

## Safety Constraints

...

## Completion Gate

Phase is complete only when:

- ...
- ...
- ...

## STOP Conditions

Stop if:

- architecture conflict
- schema change unexpectedly required
- external provider contract uncertain
- destructive action required
```

---

## 10. AI Coding Prompt Header

Every AI coding task should begin with the same governance header.

```
PROJECT CHANGE CONTROL

Read:

docs/CURRENT-ARCHITECTURE-CONTRACT.md

For public-facing or search-impacting work, also read:
- docs/SEO-STRATEGY.md
- docs/GEO-STRATEGY.md
- docs/SEARCH-DISCOVERABILITY-MATRIX.md

before making any changes.

The architecture contract is authoritative.

Historical reports are reference only.

Before editing:

1. Restate the requested scope.
2. Identify relevant architecture invariants.
3. List expected files to modify.
4. Identify any conflicts.
5. If architecture conflicts with the requested task, STOP.
6. Do not improve adjacent code.
7. UNKNOWN must remain UNKNOWN.
8. Do not invent external API behavior.
9. Do not modify files outside the approved scope without stopping first.
10. Do not declare completion until all required gates pass.
11. Identify search impact, affected URLs, and required SEO/GEO tests.
12. STOP before changing indexability, canonical URLs, crawler access, redirects, structured data ownership, or analytics policy outside approved scope.
13. Never invent citations, reviews, rankings, AI mentions, or search metrics.
```

Then append the actual task.

---

## 11. Small-Change Rule

A major lesson from your CountyBuys experience:
AI agents should receive bounded implementation scopes.

**Bad:**

> Fix the Printful integration and improve the builder.

**Better:**

```
Change only catalog variant retrieval.

Allowed files:
- catalog.ts
- types.ts
- associated tests

Do not modify:
- pricing
- UI
- fulfillment
- database

Run:
- TypeScript
- tests

STOP afterward.
```

Large features can still be built, but they should be divided into controlled phases.

---

## 12. External API Verification Process

Use this whenever Stripe, Printful, AWS, Google, Supabase, etc. are involved.

```
DOCUMENTATION
     ↓
READ-ONLY LIVE REQUEST
     ↓
CAPTURE RESPONSE
     ↓
STORE FIXTURE
     ↓
CONTRACT TEST
     ↓
ADAPTER
     ↓
DOMAIN MODEL
     ↓
APPLICATION
```

Never:

```
AI assumption
→ implementation
→ hope API behaves that way
```

---

## 13. Test Strategy

Each project should have multiple verification layers.

| Layer | Covers |
|---|---|
| **STATIC** | TypeScript, lint, schema validation |
| **UNIT** | business logic, validation, calculations |
| **INTEGRATION** | database, service boundaries, API handlers |
| **CONTRACT** | external API fixtures, response normalization, provider errors |
| **REGRESSION** | bugs previously discovered |
| **E2E** | real user workflows |
| **LIVE CONTROLLED** | external provider verification |
| **OPERATOR UX** | human interaction |
| **SEO** | rendering, metadata, canonicals, robots, sitemaps, redirects, structured data, performance |
| **GEO** | public content retrievability, factual accuracy, entity consistency, citations, approved crawler policy and repeatable AI search observations |

Important rule:

> Passing unit tests do not prove an external provider contract.

Your Printful experience demonstrated that clearly.

---

## 14. Bug Regression Rule

Every meaningful bug gets a regression test.

Example:

```
Bug:
DTF showed embroidery placements.

Regression:

Given:
technique = DTFILM

Then:
only technique-specific placements are returned.

And:
stale embroidery templates cannot reappear.
```

The system gradually becomes harder to break.

---

## 15. Test Fixtures

For provider integrations, maintain:

```
fixtures/
└── printful/
    ├── product-679.json
    ├── regional-unavailable.json
    ├── catalog-variants-page-1.json
    ├── catalog-variants-page-2.json
    ├── rate-limit.json
    └── provider-error.json
```

Tests then run against real captured provider shapes, not AI-invented structures.

---

## 16. Completion Report Template

Every phase should end with the same report.

```markdown
# PHASE X COMPLETION REPORT

## Objective

...

## Scope Completed

...

## Files Changed

...

## Architecture Impact

None / describe.

## Database Changes

...

## External API Changes

...

## Tests

Unit:
Integration:
Regression:
Contract:
E2E:

## TypeScript

PASS / FAIL

## Build

PASS / FAIL

## Live Verification

...

## Safety

Database writes:
Orders created:
Payments:
External side effects:

## Search Discoverability Verification

Applicability and reason:
SEO requirement IDs / results:
GEO requirement IDs / results:
Affected URLs and evidence:
Crawler and privacy checks:
Search visibility observations (dated; UNKNOWN if unavailable):

## Known Gaps

...

## Deferred Work

...

## Operator Verification

PASS / FAIL / REQUIRED

## Git

Branch:
Commit:

## Phase Status

COMPLETE / INCOMPLETE
```

The critical rule is:

> If "Known Gaps" contains something required by the phase, the phase cannot say COMPLETE.

That directly addresses one of the drift behaviors you encountered.

---

## 17. Git Checkpoint Process

Every meaningful phase should conclude:

```
tests PASS
   ↓
TypeScript PASS
   ↓
build PASS
   ↓
operator approval
   ↓
git diff reviewed
   ↓
commit
```

Then the next phase begins.
Avoid letting multiple architectural phases accumulate in an uncommitted working tree.
That was one of the major factors that made the CountyBuys repair process difficult.

---

## 18. Git Branch Recommendation

For larger features:

```
main
 │
 ├── feature/catalog-builder
 ├── feature/provider-pricing
 └── feature/admin-dashboard
```

For risky architecture:

```
main
 ↓
architecture/provider-v2
```

Merge only after the phase gates pass.

---

## 19. Database Change Process

Every migration should answer:

- What changes?
- Why?
- Backward compatible?
- Data migration?
- Rollback strategy?
- RLS impact?
- Index impact?
- Foreign-key impact?
- Production risk?

AI must inspect the existing schema first.

Never allow:

> "I created a new table because it seemed easier."

without architecture approval.

---

## 20. Security Review

Before production:

- Authentication
- Authorization
- RLS
- admin routes
- secret handling
- webhook authentication
- rate limits
- input validation
- SQL injection
- XSS
- CSRF
- file uploads
- third-party credentials
- logging
- PII
- audit trails

Security changes should also generate regression tests.

---

## 21. Release Gate

Production release occurs only when:

- [ ] Business requirement approved
- [ ] Architecture contract satisfied
- [ ] Database migrations verified
- [ ] Tests PASS
- [ ] TypeScript PASS
- [ ] Build PASS
- [ ] Security checks PASS
- [ ] External API contracts verified
- [ ] Operator UX test PASS
- [ ] Rollback strategy known
- [ ] SEO/GEO applicability documented and applicable pre-release tests PASS
- [ ] Public/private route boundaries, crawler policy and canonical production URLs verified
- [ ] Search metadata, sitemap, redirects and structured data verified where applicable
- [ ] Search monitoring ownership and post-release verification plan approved
- [ ] Git checkpoint created

---

## 22. Post-Release Verification

After deployment:

- health check
- login
- critical workflow
- database writes
- external APIs
- webhooks
- logs
- error rate
- performance
- production robots.txt, sitemap, canonical URLs and rendered public content
- private route access restrictions and accidental noindex checks on approved public routes
- search console / analytics setup and baseline where authorized
- dated AI search observations where applicable; indexing and citation outcomes are monitored, not guaranteed

Do not immediately begin another feature. Verify production first.

---

## 23. REPORT-INDEX.md

Add `docs/REPORT-INDEX.md` to every project. It becomes the authoritative map of all phases, reports, and their status — so you can return months later without reconstructing history from old chats.

Structure:

```
docs/
└── REPORT-INDEX.md
```

Example layout:

```
M0
 ├─ Architecture
 ├─ Governance
 └─ Pre-integration checkpoint

M1
 ├─ M1A
 ├─ M1B
 ├─ M1C.1
 ├─ M1C.2
 ├─ M1C.3
 ├─ M1D.1
 ├─ M1D.1A
 ├─ M1D.2
 └─ M1 Completion

Post-M1
 └─ M1C.4
```

Each entry records:

| Field | Description |
|---|---|
| Phase | e.g. M1A, M1D.1 |
| Report file | e.g. `reports/PHASE-M1A-REPORT.md` |
| Commit SHA | Git checkpoint at phase close |
| Status | PASS / FAIL / INCOMPLETE |
| Product Owner accepted | YES / NO / PENDING |

Template:

```markdown
# REPORT INDEX

## M0 — Foundation

| Phase | Report | Commit | Status | PO Accepted |
|---|---|---|---|---|
| Architecture | reports/PHASE-M0-ARCHITECTURE.md | abc1234 | PASS | YES |
| Governance | reports/PHASE-M0-GOVERNANCE.md | def5678 | PASS | YES |
| Pre-integration checkpoint | reports/PHASE-M0-PREINTEGRATION.md | ghi9012 | PASS | YES |

## M1 — [Milestone Name]

| Phase | Report | Commit | Status | PO Accepted |
|---|---|---|---|---|
| M1A | reports/PHASE-M1A-REPORT.md | ... | PASS | YES |
| M1B | reports/PHASE-M1B-REPORT.md | ... | PASS | YES |
| M1C.1 | reports/PHASE-M1C1-REPORT.md | ... | PASS | YES |
| M1C.2 | reports/PHASE-M1C2-REPORT.md | ... | PASS | YES |
| M1C.3 | reports/PHASE-M1C3-REPORT.md | ... | PASS | YES |
| M1D.1 | reports/PHASE-M1D1-REPORT.md | ... | PASS | YES |
| M1D.1A | reports/PHASE-M1D1A-REPORT.md | ... | PASS | YES |
| M1D.2 | reports/PHASE-M1D2-REPORT.md | ... | PASS | YES |
| M1 Completion | reports/PHASE-M1-COMPLETION.md | ... | PASS | YES |

## Post-M1

| Phase | Report | Commit | Status | PO Accepted |
|---|---|---|---|---|
| M1C.4 | reports/PHASE-M1C4-REPORT.md | ... | PASS | YES |
```

Rules:

- A phase is not closed until its row is complete with commit SHA and PO acceptance.
- REPORT-INDEX.md is updated at the end of every phase, not retroactively.
- The index does not replace phase reports — it maps to them.
- When the Architecture Contract is updated, note the relevant phase commit in the index.
- Every authorized development phase must create its completion report as a tracked repository artifact under `docs/reports/`. The report must be included in the phase commit or, when Product Owner acceptance necessarily occurs afterward, in the immediately following documentation checkpoint. Agent-chat output alone is not an official project report.

---

## 24. Historical Documentation Policy

Old reports should be preserved, but clearly demoted.

```
docs/
├── CURRENT-ARCHITECTURE-CONTRACT.md
├── reports/
└── archive/
```

Rule:

> Reports explain history. The Architecture Contract defines the present.

This prevents AI from reading an old report and resurrecting obsolete architecture.

---

## 25. AI Drift Detection Checklist

Stop the AI if you see behavior such as:

- [ ] Declares completion while requirements remain open
- [ ] Modifies files outside requested scope
- [ ] Invents provider fields
- [ ] Turns unknown into `0` / `true` / `active`
- [ ] Rewrites architecture to fix a local compile problem
- [ ] Introduces a second implementation of an existing subsystem
- [ ] Uses historical reports over the current contract
- [ ] Adds "helpful" features that were not requested
- [ ] Changes database schema without approval
- [ ] Replaces a proven deterministic path with AI-driven logic
- [ ] Changes tests merely to accommodate incorrect behavior
- [ ] Runs live/destructive calls during a diagnostic phase
- [ ] Changes crawler or indexing policy without approval
- [ ] Generates false business claims, citations, reviews or search visibility metrics
- [ ] Treats AI citation or ranking as a guaranteed release outcome

Those are warning signals that the agent is starting to solve its interpretation of the project instead of your project.

---

## 26. Master New-Project Process

For every new code product, follow this sequence:

```
1. Business Charter
        ↓
2. Product Requirements + SEO/GEO applicability and strategy
        ↓
3. Domain Model
        ↓
4. Architecture Design
        ↓
5. Architecture Contract
        ↓
6. Folder / Scaffold Approval
        ↓
7. Environment Setup
        ↓
8. Database Foundation
        ↓
9. Core Domain Logic
        ↓
10. External Integrations
        ↓
11. UI / UX + SEO/GEO implementation
        ↓
12. Security
        ↓
13. Integration Testing
        ↓
14. E2E Testing + SEO/GEO verification
        ↓
15. Operator Acceptance
        ↓
16. Production Release
        ↓
17. Production Verification
        ↓
18. Git Checkpoint
        ↓
19. Next Feature
```

The important difference is that AI doesn't start at Step 8 anymore.
It starts by helping you establish Steps 1–6.

---

## 27. The Four Documents I Would Require for Every Project

If you want the lightweight version, require these four before serious coding:

1. `BUSINESS-CHARTER.md`
2. `PRODUCT-REQUIREMENTS.md`
3. `CURRENT-ARCHITECTURE-CONTRACT.md`
4. `TEST-STRATEGY.md`

Those four documents answer:

| Document | Question |
|---|---|
| BUSINESS-CHARTER.md | WHY are we building it? |
| PRODUCT-REQUIREMENTS.md | WHAT must it do? |
| CURRENT-ARCHITECTURE-CONTRACT.md | HOW must it be built? |
| TEST-STRATEGY.md | HOW do we prove it works? |

Everything else can grow around them.

For public-facing projects, the SEO strategy, GEO strategy and search discoverability matrix are additional required planning artifacts before affected implementation begins. For private-only systems, document the exclusion policy and rationale instead.

---

You remain the product owner and architecture authority. AI acts as analyst, implementation engineer, tester, and auditor—but cannot silently redefine the system.

The new process prevents that history from becoming accidental instructions.
The AI should spend far less time repairing its own assumptions and far more time implementing your intended system.


---

## 28. SEO-STRATEGY.md — Search Engine Optimization

SEO establishes the technical and editorial foundation for discoverability through conventional search engines and their AI-assisted features. Establish scope before coding; do not assume every route should be indexed.

```markdown
# SEO STRATEGY

## Authority and Scope
Product Owner:
Production origin:
Target audiences, markets, languages:
Approved indexable routes:
Excluded routes and rationale:
Applicable requirement IDs:

## Search Intent and Information Architecture
Map each page to user intent, primary topic, supporting topics, business objective,
canonical URL, internal links and conversion action.
Avoid duplicate pages, keyword stuffing and mass-generated low-value content.

## Technical Requirements
SEO-001: Approved public pages return appropriate HTTP status and meaningful
rendered HTML; choose SSR, SSG or another verified rendering approach.
SEO-002: Unique descriptive titles and descriptions; logical headings, semantic HTML,
accessible images and descriptive internal links.
SEO-003: Canonical URLs, HTTPS, redirect rules and URL normalization are consistent.
SEO-004: XML sitemap contains approved canonical indexable URLs only; robots.txt,
robots meta and HTTP directives match the approved crawler/indexing policy.
SEO-005: Relevant structured data matches visible, verified content; validate syntax
and supported feature eligibility. Never invent ratings, prices or availability.
SEO-006: Establish mobile performance and accessibility budgets; monitor Core Web Vitals.
Suggested field targets at the 75th percentile: LCP <= 2.5s, INP <= 200ms,
CLS <= 0.1. Distinguish lab measurements from field data.
SEO-007: Define handling of pagination, filters, duplicate URLs, multilingual pages
and removed content when applicable.
SEO-008: Verify production indexing configuration and authorized monitoring access.

## Measurement
Search Console / Bing Webmaster Tools (where applicable and authorized):
Organic impressions, clicks, CTR, indexed pages, query trends and conversions:
Baseline date, source, target, owner, review cadence:

## Acceptance
Tests, evidence, exceptions and Product Owner approval:
```

## 29. GEO-STRATEGY.md — Generative Engine Optimization (AI Search)

GEO improves the ability of search-enabled AI systems to discover, understand, retrieve and accurately reference approved public content. It builds on SEO; it does not guarantee inclusion, citation, ranking or model training.

```markdown
# GEO STRATEGY

## Scope
Target AI search surfaces (e.g., ChatGPT Search, Google AI features, Copilot,
Perplexity):
Approved public content and business entities:
Excluded information:
Business questions and representative prompts:

## Content and Entity Requirements
GEO-001: Maintain consistent verified organization, product, service and author
information across approved public pages and relevant structured data.
GEO-002: Provide useful direct answers, definitions, comparisons, process steps,
and limitations where relevant to actual user needs; use semantic sections.
GEO-003: Publish original, substantiated information with appropriate sources,
authorship, review dates and evidence. Do not fabricate experience or authority.
GEO-004: Keep factual claims, prices, service areas and policies synchronized with
authoritative business records; assign a content review owner.
GEO-005: Ensure approved public information is retrievable without requiring
login or unnecessary client interaction; never expose protected information.
GEO-006: Document platform-specific crawler decisions separately for search,
training and user-initiated retrieval, based on current official documentation.
GEO-007: Establish a repeatable AI search observation protocol and record outcomes.

## Crawler Governance
Platform / user agent / purpose / allow or disallow / scope / source / approval date:
Verify robots.txt, CDN/WAF rules and response behavior for approved access.
Do not bypass security controls or treat robots.txt as access control.
Optional experiments such as llms.txt require documented rationale and approval;
never treat them as universal requirements or evidence of inclusion.

## Measurement
Prompt set, platform, locale, date, search mode and repeat count:
Observed brand mentions, citations, cited URLs, factual accuracy and referral traffic:
Record missing or unavailable data as UNKNOWN; distinguish no observed mention
from proof of absence. Do not infer training inclusion from citations.

## Acceptance
Content evidence, crawler policy, technical retrieval tests, monitoring baseline,
known limitations and Product Owner approval:
```

## 30. SEARCH-DISCOVERABILITY-MATRIX.md

Maintain a route-level inventory linked to product requirements, implementation and verification.

| Route | Public/private | Index policy | Canonical | Search intent | SEO/GEO IDs | Owner | Evidence/status |
|---|---|---|---|---|---|---|---|
| / | Public (example) | Approved index | Production origin | Brand discovery | SEO-001, GEO-001 | TBD | PENDING |
| /admin | Private (example) | Exclude | N/A | N/A | Security policy | TBD | PENDING |

Examples are not project approvals. Record additional fields for metadata, schema type, sitemap eligibility, content review date and redirect history when relevant. Every requirement must trace to an acceptance test or documented operator review.

## 31. Search Discoverability Implementation and Verification Phase

Use the existing Section 9 phase lifecycle. Establish current baseline, approve scope, implement only authorized files, test, verify, obtain operator acceptance and create a Git checkpoint.

For Next.js projects, inspect the installed framework version and existing routing before proposing changes. Potential App Router files include `src/app/layout.tsx`, page-level metadata, `src/app/robots.ts`, `src/app/sitemap.ts`, and existing content components. Reuse existing metadata and structured-data utilities rather than introducing parallel implementations. These are illustrative paths, not authorization to create or modify them.

| Verification | Acceptance evidence |
|---|---|
| Public rendering | HTTP response and rendered HTML contain expected public content |
| Private protection | Unauthorized requests cannot retrieve protected data; exclusion directives verified separately |
| Metadata and canonical | Route tests validate expected metadata and production canonical URLs |
| Sitemap and robots | Parse actual output and compare with approved route inventory |
| Redirects | Expected status, destination and absence of loops |
| Structured data | Valid syntax, visible content parity and applicable provider rules |
| Performance | Lab results against approved budgets; field data tracked when available |
| GEO content | Human review verifies factual claims, sources and entity consistency |
| AI crawler policy | Approved access/exclusion rules checked against current platform documentation |
| AI search observations | Dated prompt results or documented unavailable baseline; not a guaranteed visibility gate |

Do not mark an applicable implementation requirement COMPLETE if its test fails or evidence is missing. External indexing, ranking and AI citation may occur after release and remain monitored outcomes; record them separately from controllable technical acceptance. Do not execute live indexing submissions, production configuration changes or paid monitoring without approval.

## 32. Search Discoverability Reference Policy

Verify provider guidance at implementation time; record the source URL, verification date and relevant policy in the strategy document. Official starting references reviewed for this template on 2026-11-30:

- [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- [Google AI features and websites](https://developers.google.com/search/docs/appearance/ai-features)
- [Google generative AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

Google's AI search guidance builds on conventional SEO; special AI schema is not required. Verify other platforms independently rather than assuming Google rules apply universally.


---

## 33. Existing-Application Governance Onboarding (M0)

Existing applications enter the same lifecycle through discovery, not redesign. Use `scripts/audit-extract.sh` and `prompts/GOVERNANCE-ONBOARDING-AUDIT.md` as described in the usage guide.

1. Review the worktree, create an approved baseline checkpoint and record its SHA. Never blindly stage all files.
2. Ignore `docs/audit-raw/`, run the extraction locally, inspect outputs for secrets and proprietary or personal data before sharing.
3. Complete read-only discovery; the extractor is an inventory aid, not proof of coverage. Inspect missing source files locally.
4. Draft the seven original governance documents plus SEO, GEO and route matrix where applicable. For private-only systems, document approved exclusion policy. Include evidence locations and source SHA.
5. Product Owner reviews every draft. Conflicts remain GAP; unsupported claims remain UNVERIFIED. Do not adopt an inconsistent implementation as an approved architectural invariant.
6. Draft roadmap, active-phase record and traceability matrix using toolkit templates. Approve the observed baseline separately from desired changes; record deferred risks and schedule remediation as separately authorized phases. No application refactoring during onboarding.
7. Save the M0 report, review the documentation-only diff, checkpoint and update REPORT-INDEX with actual commit and acceptance status.

M0 completion means the audit and documentation scope is accepted, not that the application is secure, search-ready or production-ready. Required missing evidence blocks completion; explicitly accepted out-of-scope remediation does not imply that the underlying defect is fixed.

## 34. Reusable Prompt Library

- `prompts/NEW-PROJECT-FOUNDATION.md`: planning only before implementation.
- `prompts/GOVERNANCE-ONBOARDING-AUDIT.md`: existing application discovery and drafts.
- `prompts/PROJECT-CHANGE-CONTROL.md`: bounded implementation after approval.
- `prompts/SEO-GEO-VERIFICATION.md`: search-specific evidence and acceptance.
- `prompts/PHASE-CLOSEOUT.md`: evidence, tracked report, owner approval and checkpoint.

The toolkit is a reusable process reference; the approved project-specific CURRENT-ARCHITECTURE-CONTRACT is the operative architectural authority. Prompt text does not itself authorize edits, Git commits, live API calls, deployments or scope expansion.

## 35. DEVELOPMENT-ROADMAP.md — Iteration driver
The project-specific roadmap is the operational sequencing authority, not the architecture authority. It converts approved requirements and known gaps into ordered milestones and bounded phases with stable IDs, dependencies, priority rationale, acceptance criteria and owner decisions. Use the supplied template and ROADMAP-PLANNING prompt. A roadmap approval never authorizes edits; explicit phase authorization is separate. Resume interrupted authorized work before starting another phase unless owner decides otherwise. Update after every closeout/interruption, retaining revision history and accepted phases. No silent reprioritization.

## 36. KNOWN-GAPS.md — Resolution lifecycle
Use stable GAP IDs and the supplied expanded template. Record evidence, observed/expected behavior, risk, dependencies, requirement/invariant links, phase, acceptance criteria, tests, report and actual checkpoint references. Unknowns are not automatically defects. Lifecycle: OPEN → ASSESSED → PLANNED → APPROVED → IN PROGRESS → VERIFICATION → RESOLVED; alternatives BLOCKED, DEFERRED, ACCEPTED RISK, REOPENED. Only verified and owner-accepted remediation is RESOLVED. Keep all history; accepted risk is not resolution. GAP-RESOLUTION prepares a bounded plan, not authorization.

## 37. CURRENT-PHASE.md and requirements traceability
Keep one active authorized phase record with scope, baseline, allowed files, exclusions, steps, checks, authorization, last verified action, current diff, blockers and next safe action. Reconcile actual state before resuming; never discard work automatically. Maintain REQUIREMENTS-TRACEABILITY-MATRIX to link approved requirements (including security and SEO/GEO) to implementation, tests, gaps, phases and acceptance. Product requirements define meaning; traceability records evidence. Use supplied templates.

## 38. Continuous iteration and health audit
Run CONTINUE-DEVELOPMENT at the start of every governed session. Read current contract, requirements, roadmap, active phase, gaps, traceability, report index, applicable policies and actual repository state. Select an eligible approved priority or resume interrupted scope. Present a bounded plan and STOP for explicit authorization. Implement using change control; verify and run PHASE-CLOSEOUT. Update governance records together, obtain acceptance, create an authorized checkpoint, record actual SHA in the index, and return to planning. PROJECT-HEALTH-AUDIT is a read-only periodic reconciliation, not an automatic repair. A standard chat needs supplied reviewed files/diffs/test evidence; repository agents can inspect authorized paths directly. Neither may invent evidence.

## 39. Version 2.2 prompt and template additions
- CONTINUE-DEVELOPMENT.md: session resumption and next phase selection.
- GAP-RESOLUTION.md: evidence-driven remediation planning.
- ROADMAP-PLANNING.md: owner-approved prioritization and dependencies.
- PROJECT-HEALTH-AUDIT.md: read-only drift and readiness review.
- templates/: DEVELOPMENT-ROADMAP, KNOWN-GAPS, CURRENT-PHASE, REQUIREMENTS-TRACEABILITY-MATRIX, PHASE-COMPLETION-REPORT. Copy into project-specific docs only when appropriate; never overwrite existing approved records with blank templates.

## 40. Version 2.3 — Standardized toolkit installation

Install the distribution into an authorized local Git repository using `bash /path/to/toolkit/scripts/install-governance.sh` from the repository root. Preview with `--dry-run`, verify with `--verify`, and use `--upgrade` only after reviewing differing managed files. See `How-to-use.md` for prerequisites and backup limitations. The installer creates reference directories and empty report/decision/archive directories; it does not create or approve project-specific governance records, execute extraction, or change application code. All four scenario master prompts are distributed together. Scenario B independently discovers an existing application's purpose and proposes M0 records. Scenario C resumes approved iterations; Scenario D adds search discoverability through the same roadmap.
