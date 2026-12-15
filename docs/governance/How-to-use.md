# How to Use — AI-Assisted Software Development Governance Toolkit

Version 2.3 | Start here | New projects and existing applications

## 1. Purpose and authority

This toolkit establishes repeatable AI-assisted development with Product Owner approval, architecture control, test evidence, Git checkpoints, SEO and GEO (AI search). It is not a framework, an application generator or an automatic deployment system. Use the master operating template as a process reference; the approved project-specific `docs/CURRENT-ARCHITECTURE-CONTRACT.md` governs implementation.

## 2. Package contents

| File | When to use |
|---|---|
| `AI-Assisted-Software-Development-Operating-Template.md` | Master standard; sections 0–40 |
| `How-to-use.md` | Installation and workflow instructions |
| `scripts/install-governance.sh` | One-command installation, preview, verification and explicit upgrade (distribution only) |
| `VERSION.txt` | Installed toolkit version |
| `prompts/SCENARIO-*.md` | Four master entry points A–D |
| `scripts/audit-extract.sh` | Local evidence extraction for an existing application |
| `prompts/NEW-PROJECT-FOUNDATION.md` | Before building a new application |
| `prompts/GOVERNANCE-ONBOARDING-AUDIT.md` | Existing application M0 audit |
| `prompts/PROJECT-CHANGE-CONTROL.md` | Every bounded implementation task |
| `prompts/SEO-GEO-VERIFICATION.md` | Search discoverability review |
| `prompts/PHASE-CLOSEOUT.md` | Each phase's report and checkpoint |
| `prompts/CONTINUE-DEVELOPMENT.md` | Resume every governed session |
| `prompts/GAP-RESOLUTION.md` | Plan bounded gap remediation |
| `prompts/ROADMAP-PLANNING.md` | Prioritize phases and dependencies |
| `prompts/PROJECT-HEALTH-AUDIT.md` | Read-only health and drift review |
| `templates/*.md` | Five reusable project record templates |

## 3. Install into a project — standardized installer

Prerequisites: Ubuntu/Linux, Bash, Git, ordinary GNU command-line utilities, a writable local Git repository root, and the extracted distribution outside that repository. For a new project, create the intended directory and initialize Git separately only with approval (`git init`). An initial commit is not required for installation, but establish an approved baseline before an existing-project audit. No sudo is necessary. The installer does not initialize Git, install dependencies, run the audit, stage, commit, deploy or alter application code.

### 3.1 Extract and install

```bash
cd ~/Downloads
unzip AI-Development-Governance-v2.3.zip
cd ~/projects/my-application  # replace with actual repository root
TOOLKIT="$HOME/Downloads/AI-Development-Governance"
bash "$TOOLKIT/scripts/install-governance.sh" --dry-run
bash "$TOOLKIT/scripts/install-governance.sh"
bash "$TOOLKIT/scripts/install-governance.sh" --verify
```

Alternatively, run from anywhere using `--target /absolute/path/to/project`. The installer is a distribution-side utility: keep the extracted package for upgrades and verification. Only the audit extractor is copied to the project's `scripts/` folder. All four scenario prompts are bundled; separate downloads are no longer needed.

### 3.2 What is created, by whom

| Path in project | Created by | Purpose |
|---|---|---|
| `docs/governance/` | Installer | Master template, usage guide, version marker |
| `docs/governance/prompts/` | Installer | Four scenario master prompts and nine specialized prompts |
| `docs/governance/templates/` | Installer | Five reusable record blueprints |
| `scripts/audit-extract.sh` | Installer | Executable local evidence collector |
| `docs/reports/` | Installer | Empty directory for future approved phase reports |
| `docs/decisions/` | Installer | Empty directory for architecture decisions |
| `docs/archive/superseded-documents/` | Installer | Empty directory for historical documentation |
| `.gitignore` | Installer, if needed | Root audit exclusion; existing content preserved |
| `docs/audit-raw/` | Audit extractor | Local evidence generated only when explicitly executed |
| `docs/KNOWN-GAPS.md`, `docs/DEVELOPMENT-ROADMAP.md`, etc. | AI/owner after review | Actual application-specific governance records; never initialized as blank files by installer |

Empty directories are not tracked by Git unless they contain tracked files. The installer will recreate them on a later installation. No application source scaffolding is generated.

### 3.3 Upgrading an existing v2.2 installation

Preview with `--dry-run`. Compare any DIFF paths against the extracted release before authorizing an upgrade. Default installation refuses differing managed files before writing anything. With explicit approval:

```bash
bash "$TOOLKIT/scripts/install-governance.sh" --upgrade
bash "$TOOLKIT/scripts/install-governance.sh" --verify
git status --short
```

Upgrade replaces differing distribution-managed files only. Existing managed files and any existing .gitignore are backed up when needed to a restricted temporary directory outside the repository (printed path). Preserve that backup securely if needed; /tmp is not durable. Project-specific documentation, existing reports, decisions and unrelated files are untouched. No obsolete files are deleted. There is no automatic rollback for I/O failures; inspect the worktree and backup if interrupted. Use a trusted local checkout with no concurrent filesystem changes. Verification compares installed managed files with the extracted package, checks directories, extractor syntax/executable permission and representative audit ignore paths; it does not certify application security or test results.

### 3.4 Start the audit separately

Review the installation changes and establish an approved Git baseline. Confirm no raw evidence is tracked, inspect the extractor and execute from project root only when authorized:

```bash
git status --short
git check-ignore docs/audit-raw/ docs/audit-raw/baseline.txt
bash -n scripts/audit-extract.sh
bash scripts/audit-extract.sh
```

The extractor creates `docs/audit-raw/` and writes evidence. Do not run over needed snapshots without preserving them securely. Review all output for secrets and personal data before sharing. The installer is not a secret scanner. The existing extraction engine is unchanged.

## 4. Choose a workflow

| Situation | Start with |
|---|---|
| New application / empty repository | Workflow A |
| Existing site, SaaS, API or legacy application without governance | Workflow B |
| Existing governed project | Workflow C |
| Public-facing site, ecommerce or mixed public/private SaaS | Applicable workflow plus D |
| Private-only system | Applicable workflow plus documented exclusion policy |

### Master prompt entry points

After installation, give your repository-aware agent the actual path to one of these files under `docs/governance/prompts/` and request execution under the master standard. Each starts with discovery/planning and stops at applicable authorization gates.

| Scenario | Master prompt |
|---|---|
| A | `SCENARIO-A-NEW-APPLICATION.md` |
| B | `SCENARIO-B-EXISTING-APPLICATION.md` |
| C | `SCENARIO-C-CONTINUE-DEVELOPMENT.md` |
| D | `SCENARIO-D-SEO-GEO.md` |

For an existing application begin with B: instruct the agent to independently infer application identity, purpose, audience, workflows and architecture from evidence, prepare draft M0 records and roadmap, and stop before remediation. After M0 acceptance use C for iterations and D for specialized search planning and verification. No separate search backlog overrides the approved roadmap.

### Workflow A — New project

1. Give the AI the master template and `NEW-PROJECT-FOUNDATION.md`, your business objective, users, required features, constraints and budget. Request planning only.
2. Review business charter, product requirements, domain model, architecture, security/environment, integration and test strategy drafts. For public/mixed systems require SEO strategy, GEO strategy and route matrix before affected implementation. For private-only systems approve the exclusion rationale and access controls.
3. Approve architecture and folder structure. Save project-specific documents under `docs/`, not inside the reusable `docs/governance/` reference directory. Record unresolved decisions in KNOWN-GAPS and ADRs where appropriate.
4. Draft and approve the roadmap, gap register, traceability matrix and current-phase record (NONE). Establish the M0 foundation report and baseline commit, following the checkpoint procedure below. Do not imply code or tests already exist. Mark not-yet-applicable checks N/A with reason.
5. Authorize the first implementation phase separately. Use Workflow C for each subsequent phase.

### Workflow B — Existing application (M0 onboarding)

**B1 — Establish a clean baseline.** Review `git status`, `git diff`, and existing branches. Create a new branch if appropriate. For an existing clean Git repository:

```bash
git switch -c governance/onboarding
git rev-parse HEAD
```

If that branch already exists, review it before switching. If there are pending changes (including toolkit installation), review and stage only explicitly approved files, then commit with a meaningful message. Do not commit secrets, generated outputs or unrelated work. If Git is not initialized, establish an approved repository first. Record the audited SHA and any worktree differences; a dirty worktree is not identical to its commit.

**B2 — Extract facts.** Confirm the ignore rule works and run from project root:

```bash
git check-ignore docs/audit-raw/
bash -n scripts/audit-extract.sh
bash scripts/audit-extract.sh
```

The script writes local files only; it does not run tests, start an application, contact providers or inspect live production. It overwrites named outputs on repeat runs; preserve needed snapshots securely elsewhere. Use a fresh extraction for each baseline.

| Output | Evidence |
|---|---|
| `baseline.txt`, `worktree-status.txt` | Commit, UTC date and worktree status |
| `structure.txt`, `dependencies.txt` | Directory inventory and supported manifests |
| `env-keys.txt` | Environment variable names from supported env files |
| `schema.txt`, `types.txt` | Candidate schemas and domain/type files |
| `api-routes.txt`, `external-calls.txt`, `auth-patterns.txt` | Candidate routes, integrations, authentication references |
| `config.txt`, `test-inventory.txt` | Configuration and test inventory (not test results) |
| `existing-docs.txt`, `readme.txt`, `git-log.txt` | Historical context and recent Git history |
| `search-discoverability.txt` | Candidate public routes, metadata, indexing and crawler references |

**Important:** Except for the environment-key extraction, outputs can contain full source or matching lines, including hardcoded secrets, PII or proprietary data. Even filenames and variable names may be sensitive. Inspect every output locally and redact a copy before sharing with any AI system. The extractor is heuristic: missing matches do not prove absence. Inspect source files directly for complete evidence. Do not publish or commit raw outputs. Existing output may also be present from a previous run; do not attach unexpected files.

**B3 — Start an audit session.** Supply the master template, `docs/governance/prompts/GOVERNANCE-ONBOARDING-AUDIT.md`, and the reviewed evidence files listed above. Where the agent can access the repository locally, allow read-only source inspection. Example instruction:

```text
Perform a read-only M0 governance onboarding audit of this repository.
Read docs/governance/AI-Assisted-Software-Development-Operating-Template.md
and docs/governance/prompts/GOVERNANCE-ONBOARDING-AUDIT.md.
Use reviewed evidence from docs/audit-raw/ and approved read-only source access.
Baseline SHA: [actual SHA]; worktree differences: [actual status].
Confirm discovery coverage before drafting. Stop on missing required evidence.
Do not modify application code, run live APIs, commit, or deploy.
Produce drafts, evidence references, unresolved gaps and audit summary only.
```

**B4 — Review drafts.** The audit retains the original seven documents: BUSINESS-CHARTER, CURRENT-ARCHITECTURE-CONTRACT, DOMAIN-MODEL, PRODUCT-REQUIREMENTS, API-CONTRACTS, KNOWN-GAPS and TEST-STRATEGY (all `.md`). Public/mixed projects also require SEO-STRATEGY, GEO-STRATEGY and SEARCH-DISCOVERABILITY-MATRIX. Private-only projects must document exclusion policy in the contract and matrix; record other search artifacts as N/A with approval. Additional security/environment/release documents are prepared when applicable.

- UNVERIFIED: evidence or owner confirmation is missing. Never substitute a guess.
- GAP: observed inconsistency, risk or confirmed missing requirement; retain evidence and risk classification.
- Unmarked: still requires supporting evidence; not automatically true or approved.
- Separate observed behavior from desired architecture. Do not silently resolve conflicting patterns or approve insecure behavior.

**B5 — Save and checkpoint.** Draft roadmap, expanded gap register, traceability and current-phase record using templates; review priorities and dependencies separately from audit acceptance. Save accepted drafts in `docs/`, create `docs/reports/PHASE-M0-GOVERNANCE.md` from master Section 16, and record the scope, baseline, evidence, risks, deferred remediation and owner acceptance. M0 is documentation onboarding, not proof of release readiness. Use the checkpoint procedure in Section 6. Do not call M0 complete if required audit evidence or documents are missing.

### Workflow C — Each development phase

1. Run CONTINUE-DEVELOPMENT. Reconcile CURRENT-PHASE and actual Git state. Resume authorized interrupted scope or select the next eligible phase from the approved DEVELOPMENT-ROADMAP. Link requirement and gap IDs. If roadmap missing, use ROADMAP-PLANNING first.
2. Give the agent `PROJECT-CHANGE-CONTROL.md` and fill in task, allowed files, exclusions and acceptance criteria. Require its scope and conflict review before authorization.
3. Record actual starting baseline, design, implementation and tests. Stop on unexpected architecture, schema, provider or security issues. External provider uncertainty requires authorized read-only verification and fixtures before adapter implementation.
4. Verify functional, regression, integration, security and applicable SEO/GEO criteria. Use Workflow D where relevant.
5. Use `PHASE-CLOSEOUT.md` to synchronize gaps, roadmap, traceability, active phase and release readiness and draft the tracked report, obtain Product Owner acceptance, and checkpoint. Never mark incomplete tests or unverified requirements as passed. Do not begin another phase before closing the current one or explicitly recording its blocked status.

### Workflow D — SEO and GEO (AI search)

Before coding, approve route visibility and indexing intent, canonical URLs, content ownership, crawler policies and applicable SEO/GEO requirement IDs. Use master Sections 28–32. Public discoverability does not authorize exposure of private data. `robots.txt` is not access control. Search crawler, training crawler and user-initiated retrieval policies are separate decisions.

At implementation and release, use `SEO-GEO-VERIFICATION.md`. Inspect rendered public content, metadata, canonical URLs, redirects, sitemap/robots, structured data, performance, access control and factual content. Record actual evidence, environment and date. Verify provider policies using official documentation at implementation time. Monitor indexing, traffic, AI mentions, citations and answer accuracy after release. Rankings and AI citations are not guaranteed and do not constitute technical acceptance tests. No indexing submission or live crawler policy change without approval. `llms.txt` is optional, not a prerequisite.

## 5. Standard phase lifecycle

```text
DISCOVER -> BASELINE -> DESIGN -> IMPLEMENT -> TEST -> VERIFY
    -> PRODUCT OWNER ACCEPTANCE -> GIT CHECKPOINT -> NEXT PHASE
```

M0 existing-project audit is read-only with respect to application code; documentation writes and Git actions are separately approved. Record PASS, FAIL, INCOMPLETE or N/A only as evidence supports; unrun checks are NOT RUN, not PASS.

## 6. Git checkpoint and report index

1. Review `git status --short`, `git diff` and the scope of all changed files. Review the report and actual test evidence; obtain Product Owner acceptance.
2. Stage only approved files by explicit path. Example for M0 (adapt to actual files):

```bash
git add -- docs/BUSINESS-CHARTER.md docs/CURRENT-ARCHITECTURE-CONTRACT.md \
  docs/DOMAIN-MODEL.md docs/PRODUCT-REQUIREMENTS.md docs/API-CONTRACTS.md \
  docs/KNOWN-GAPS.md docs/TEST-STRATEGY.md docs/reports/PHASE-M0-GOVERNANCE.md
 # Also stage applicable search documents and other approved files explicitly.
# Review/stage DEVELOPMENT-ROADMAP.md, CURRENT-PHASE.md and
# REQUIREMENTS-TRACEABILITY-MATRIX.md by explicit docs/ paths when approved.
git diff --cached --stat
git diff --cached
# Only after owner approval:
git commit -m "governance: M0 onboarding documentation"
git rev-parse HEAD
```

3. Create/update `docs/REPORT-INDEX.md` with actual SHA and acceptance. Example placeholders, not a record of success:

| Phase | Report | Commit | Status | PO Accepted |
|---|---|---|---|---|
| Governance onboarding | reports/PHASE-M0-GOVERNANCE.md | [actual SHA] | [PASS/FAIL/INCOMPLETE] | [YES/NO/PENDING] |

4. Review and commit the index separately: `git add -- docs/REPORT-INDEX.md`, then `git diff --cached`, then (after approval) `git commit -m "governance: update report index"`. The indexed SHA is the phase commit, not the index commit itself. Pending reports and approval must remain explicit. Never invent a commit hash or acceptance. Review and commit toolkit installation files separately if not already tracked.

## 7. Production release and ongoing operations

Use master Sections 20–22 and 31. Approve rollback, migrations, environment, security, tests, operator experience and applicable discoverability checks. A pre-release checkpoint must exist before deployment; post-release verification and its checkpoint are separate. Verify production health, authorized user journeys, error rates and relevant search directives. Record observed metrics and limitations; follow the agreed monitoring cadence. Open a new authorized phase for remediation rather than silently fixing production.

## 8. Troubleshooting and limitations

- Script fails on ignore check: correct `.gitignore` and verify output is untracked; do not bypass the guard.
- Empty audit file: inspect actual framework and source; mark unknown or inapplicable with evidence.
- Missing tree: script uses find fallback; review scope and sensitive filenames.
- Agent cannot read a file: supply a reviewed excerpt or local read access; stop if required evidence is missing.
- Dirty tree or conflicting contract: record differences and obtain owner decision before implementation.
- Tests/build not configured: report NOT RUN or N/A with reason; do not claim passing.
- Search analytics absent: record UNKNOWN and establish an authorized baseline later.

## 9. Distribution notes

The two uploaded original operating templates were byte-identical. This distribution uses the previously revised SEO/GEO edition as the master, incorporates the supplied audit and extraction procedure, and adds reusable prompts. The script keeps the original heuristic collection model; environment examples now yield keys only, audit output is restricted locally, a Git ignore guard and search inventory were added, duplicate SQL scans and test count formatting corrected. It is not a secret scanner, full crawler or production audit. Review sensitive material and framework coverage every time. No project-specific application has been audited or modified by creating this toolkit.

## 10. Daily continuation — where to begin
For a new project use Workflow A; for an existing ungoverned application use B. Once M0 is accepted, begin every session with `docs/governance/prompts/CONTINUE-DEVELOPMENT.md`. Do not rerun onboarding for each iteration.

The driving document is `docs/DEVELOPMENT-ROADMAP.md`. `docs/KNOWN-GAPS.md` inventories problems; `docs/PRODUCT-REQUIREMENTS.md` defines what is required; `docs/CURRENT-ARCHITECTURE-CONTRACT.md` governs how; `docs/CURRENT-PHASE.md` stores active authorized scope and recovery state; `docs/REQUIREMENTS-TRACEABILITY-MATRIX.md` links evidence; `docs/REPORT-INDEX.md` records accepted checkpoints. The Product Owner controls approvals.

Initialize project-specific records from `docs/governance/templates/` only if absent. Never overwrite approved records with blanks. Fill drafts with actual evidence and get owner approval. For an existing v2.1 project, retain current docs and history, assign stable IDs to existing gaps without deleting them, draft the roadmap and traceability from current evidence, reconstruct interrupted scope only from actual authorization, and checkpoint the approved documentation migration. Review toolkit updates with a diff before replacing installed files. No application changes are necessary for this migration.

### Repository-aware agent
In a local coding agent with authorized repository/terminal access, instruct it to read the master standard and CONTINUE-DEVELOPMENT prompt by actual path. It should inspect Git status and relevant source, then propose the next phase. Example:

```text
Read docs/governance/AI-Assisted-Software-Development-Operating-Template.md
and docs/governance/prompts/CONTINUE-DEVELOPMENT.md.
Establish actual project state and recommend the next eligible iteration.
STOP before new implementation or Git operations; request my approval.
```

### Chat-based planning without repository access
Attach reviewed copies of contract, charter, requirements, roadmap, gaps, active phase, traceability, test strategy, report index, relevant reports and applicable SEO/GEO records, plus current Git status/diff and test evidence. Ask for a proposed phase plan; transfer the approved plan to the coding agent. Return its actual report, diff and test results for review. A report alone does not independently prove execution. Mark missing evidence UNKNOWN/NOT RUN; do not claim local access.

### Repeatable iteration
1. Read current records and reconcile actual state; stop on conflicting evidence.
2. Use ROADMAP-PLANNING if missing or priorities need revision; approve roadmap separately.
3. Use GAP-RESOLUTION for targeted deficiencies; otherwise plan the next requirement phase. Link stable IDs and acceptance criteria.
4. Approve bounded phase and record authorization in CURRENT-PHASE.
5. Implement under PROJECT-CHANGE-CONTROL; update recovery record during work; stop on scope conflict or interruption.
6. Verify tests/security and applicable SEO/GEO. Run PHASE-CLOSEOUT; retain gap history, mark resolved only with evidence and acceptance. Update roadmap, traceability and report.
7. Obtain acceptance and explicit Git authorization, record actual phase SHA in REPORT-INDEX and pending evidence links in the documentation checkpoint. Clear active phase only after closeout; preserve recovery evidence in report.
8. Return to step 1. Use PROJECT-HEALTH-AUDIT periodically or after unexplained drift; findings become proposed gaps, not automatic edits.

No project-specific tests or deployments are performed by installing this toolkit. Existing extractor is retained from v2.1; it remains a heuristic, not a secret scanner. Version 2.2 adds iteration governance, not a new extraction engine.

## 11. Version 2.3 distribution changes

Version 2.3 adds the standardized installer, version marker and all four master scenario prompts to the v2.2 package. The extraction script and existing specialized prompts/templates remain unchanged. Installation is not M0 approval. The roadmap remains the driving document for iterative development.
