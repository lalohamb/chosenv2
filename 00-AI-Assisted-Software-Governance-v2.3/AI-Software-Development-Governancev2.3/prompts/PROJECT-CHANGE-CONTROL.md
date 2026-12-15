# Project change control — prepend to each coding task
Read docs/CURRENT-ARCHITECTURE-CONTRACT.md, relevant requirements, test strategy, approved ADRs and applicable SEO/GEO strategy and matrix. Historical reports are reference only. Restate task, requirement IDs, invariants, starting commit/status, allowed files, excluded work, test commands, side effects, affected routes and completion gates. Stop on architecture conflict, unexpected schema change, uncertain provider behavior, unapproved public exposure, or destructive operation. Never invent data or expand scope. Obtain explicit authorization for new files outside scope, live calls, Git commits and deployments. Implement only approved scope, add regression tests, record actual test results and known gaps. Do not claim completion until required gates pass and owner acceptance is recorded.

Task: [insert]
Allowed files: [insert]
Out of scope: [insert]
Acceptance criteria: [insert]

Read DEVELOPMENT-ROADMAP, CURRENT-PHASE, KNOWN-GAPS and REQUIREMENTS-TRACEABILITY-MATRIX. Verify explicit phase authorization and dependencies; roadmap approval alone is insufficient. Record gap IDs and keep CURRENT-PHASE recovery fields current within approved documentation scope. If interrupted, preserve actual diff and next safe action. Do not change priorities or close gaps without evidence and owner acceptance.
