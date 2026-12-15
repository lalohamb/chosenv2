# Scenario A — New application: governed product foundation

Use at the intended repository root with Governance Toolkit v2.3 installed. Supply a concept if available; do not invent a business concept if no evidence exists.

## Mission
Act as business analyst, product architect, security and QA planner. Establish M0 before writing application code. I am Product Owner. My concept: [describe the product or reference an existing brief]. My constraints: [budget, audience, deployment, stack, deadlines, if known]. Treat blanks as UNKNOWN.

Read docs/governance/How-to-use.md, the master operating template, prompts/NEW-PROJECT-FOUNDATION.md and ROADMAP-PLANNING.md under docs/governance/, and toolkit templates. Inspect existing repository files and Git state read-only. If substantial code already exists without governance, recommend Scenario B instead. Do not overwrite files or initialize Git without approval.

## Discovery and design
Reconstruct the business problem, audience, value proposition, revenue model, success metrics, user roles and workflows from the brief. Identify assumptions and ask focused questions about material decisions. Separate MVP, deferred features and non-goals. Define stable functional/nonfunctional requirement IDs and measurable acceptance criteria. Propose options for architecture and justify tradeoffs: stack, modules, data ownership, identity, APIs, persistence, integration boundaries, security, reliability, observability, accessibility, deployment and cost. Identify external contracts needing verification. Do not claim provider behavior is verified.

Classify public/private/mixed routes; propose SEO/GEO strategies, entity/content ownership, URL policy, metadata, structured data, crawl controls, search monitoring and route-level acceptance tests as applicable. Private content requires authentication and authorization independent of crawler directives. Search placement is not guaranteed.

## Deliverables
Draft BUSINESS-CHARTER.md, PRODUCT-REQUIREMENTS.md, DOMAIN-MODEL.md, CURRENT-ARCHITECTURE-CONTRACT.md, API-CONTRACTS.md, SECURITY-MODEL.md, ENVIRONMENT-MODEL.md, TEST-STRATEGY.md, RELEASE-READINESS.md, KNOWN-GAPS.md, DEVELOPMENT-ROADMAP.md, CURRENT-PHASE.md (NONE), REQUIREMENTS-TRACEABILITY-MATRIX.md, REPORT-INDEX.md, and applicable SEO-STRATEGY.md, GEO-STRATEGY.md and SEARCH-DISCOVERABILITY-MATRIX.md. Use toolkit formats. Record ADR proposals for consequential choices. Include proposed folder scaffold and dependency direction. Map outstanding requirements and gaps to sequenced milestones and bounded phases with tests, prerequisites and owner gates.

## Stop and approval
Present the product definition, assumptions, decision alternatives, proposed architecture, risk register, deliverables and first three proposed phases. Stop for approval of business requirements, architecture, scaffold and roadmap. No code, installs, schema changes, API calls, commits or deployments. After explicit documentation approval save the agreed drafts under docs/ and request M0 checkpoint under PHASE-CLOSEOUT.md. Use CONTINUE-DEVELOPMENT.md for subsequent iterations; never interpret M0 approval as authorization to implement all milestones.
