#!/usr/bin/env bash
# audit-extract.sh
#
# Extracts project facts into docs/audit-raw/ for AI-assisted governance onboarding.
# Produces raw material only — no analysis, no modification of source files.
#
# Usage:
#   bash scripts/audit-extract.sh
#
# Run from project root.
# Output: docs/audit-raw/

set -euo pipefail
umask 077
# Local evidence only. Output may contain sensitive source material.
# Run from the repository root; refuse symlinked output locations.
if [[ ! -d docs ]]; then mkdir -p docs; fi
if [[ -L docs || -L docs/audit-raw ]]; then
  echo "Refusing symlinked output directory" >&2; exit 1
fi
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  [[ $(pwd -P) == $(cd "$(git rev-parse --show-toplevel)" && pwd -P) ]] || { echo "Run from repository root" >&2; exit 1; }
  git check-ignore -q docs/audit-raw/ || { echo "Ignore docs/audit-raw/ before running" >&2; exit 1; }
  [[ -z $(git ls-files -- docs/audit-raw/) ]] || { echo "Audit output is tracked; stop and review" >&2; exit 1; }
fi

OUT="docs/audit-raw"
mkdir -p "$OUT"
chmod 700 "$OUT"
# Refuse pre-existing links in generated output directory.
if [[ -n $(find "$OUT" -maxdepth 1 -type l -print -quit) ]]; then
  echo "Refusing symlinked audit output files" >&2; exit 1
fi
printf 'Baseline SHA: %s\nDate: %s\n' "$(git rev-parse HEAD 2>/dev/null || echo UNKNOWN)" "$(date -u +%FT%TZ)" > "$OUT/baseline.txt"
git status --short > "$OUT/worktree-status.txt" 2>/dev/null || true

echo "=== GOVERNANCE AUDIT EXTRACTION ==="
echo "Date:   $(date)"
echo "Commit: $(git rev-parse HEAD 2>/dev/null || echo 'not a git repo')"
echo "Output: $OUT/"
echo ""

# ---------------------------------------------------------------------------
# 1. Directory structure
# ---------------------------------------------------------------------------
echo ">> [1/14] directory structure"
tree -a -I 'node_modules|.git|.next|dist|build|coverage|.turbo|.cache|audit-raw' \
  --dirsfirst -L 6 > "$OUT/structure.txt" 2>/dev/null \
|| find . \
     -not -path '*/node_modules/*' -not -path '*/audit-raw/*' -not -path '*/.git/*' -not -path '*/dist/*' -not -path '*/build/*' -not -path '*/coverage/*' \
     -not -path '*/.git/*' \
     -not -path '*/.next/*' \
     -not -path '*/dist/*' \
     -not -path '*/build/*' \
     -not -path '*/coverage/*' \
   | sort > "$OUT/structure.txt"

# ---------------------------------------------------------------------------
# 2. Dependency manifests
# ---------------------------------------------------------------------------
echo ">> [2/14] dependencies"
> "$OUT/dependencies.txt"
for f in package.json requirements.txt Gemfile go.mod Cargo.toml pyproject.toml; do
  [ -f "$f" ] && { echo "=== $f ==="; cat "$f"; echo ""; } >> "$OUT/dependencies.txt" || true
done

# ---------------------------------------------------------------------------
# 3. Environment variable keys (no values)
# ---------------------------------------------------------------------------
echo ">> [3/14] environment variable keys"
> "$OUT/env-keys.txt"
# Extract names only from example AND live environment files.
for f in .env.example .env.sample .env.template .env .env.local .env.development .env.production; do
  [ -f "$f" ] && [ ! -L "$f" ] && {
    echo "=== $f (keys only) ==="
    sed -nE 's/^[[:space:]]*(export[[:space:]]+)?([A-Za-z_][A-Za-z0-9_]*)[[:space:]]*=.*/\2/p' "$f"
    echo ""
  } >> "$OUT/env-keys.txt" || true
done

# ---------------------------------------------------------------------------
# 4. Database schema
# ---------------------------------------------------------------------------
echo ">> [4/14] database schema"
> "$OUT/schema.txt"

# Prisma
find . -name "schema.prisma" -not -path '*/node_modules/*' -not -path '*/audit-raw/*' -not -path '*/.git/*' -not -path '*/dist/*' -not -path '*/build/*' -not -path '*/coverage/*' | sort | while read -r f; do
  echo "=== $f ===" >> "$OUT/schema.txt"
  cat "$f"          >> "$OUT/schema.txt"
  echo ""           >> "$OUT/schema.txt"
done

# SQL migrations
find . \( -name "*.sql" \) \
  -not -path '*/node_modules/*' -not -path '*/audit-raw/*' -not -path '*/.git/*' -not -path '*/dist/*' -not -path '*/build/*' -not -path '*/coverage/*' \
  -not -path '*/.git/*' \
  | sort | while read -r f; do
    echo "=== $f ===" >> "$OUT/schema.txt"
    cat "$f"          >> "$OUT/schema.txt"
    echo ""           >> "$OUT/schema.txt"
  done

# Drizzle schema files
find . -name "*.ts" \( -path "*/db/schema*" -o -path "*/database/schema*" \) \
  -not -path '*/node_modules/*' -not -path '*/audit-raw/*' -not -path '*/.git/*' -not -path '*/dist/*' -not -path '*/build/*' -not -path '*/coverage/*' | sort | while read -r f; do
    echo "=== $f ===" >> "$OUT/schema.txt"
    cat "$f"          >> "$OUT/schema.txt"
    echo ""           >> "$OUT/schema.txt"
  done

# Supabase SQL migrations are already included in the SQL scan above.

# ---------------------------------------------------------------------------
# 5. API routes
# ---------------------------------------------------------------------------
echo ">> [5/14] API routes"
> "$OUT/api-routes.txt"

# Next.js app router
find . -path "*/app/api/**" \( -name "route.ts" -o -name "route.js" \) \
  -not -path '*/node_modules/*' -not -path '*/audit-raw/*' -not -path '*/.git/*' -not -path '*/dist/*' -not -path '*/build/*' -not -path '*/coverage/*' | sort | while read -r f; do
    echo "=== $f ===" >> "$OUT/api-routes.txt"
    cat "$f"          >> "$OUT/api-routes.txt"
    echo ""           >> "$OUT/api-routes.txt"
  done

# Next.js pages router
find . -path "*/pages/api/**" \( -name "*.ts" -o -name "*.js" \) \
  -not -path '*/node_modules/*' -not -path '*/audit-raw/*' -not -path '*/.git/*' -not -path '*/dist/*' -not -path '*/build/*' -not -path '*/coverage/*' | sort | while read -r f; do
    echo "=== $f ===" >> "$OUT/api-routes.txt"
    cat "$f"          >> "$OUT/api-routes.txt"
    echo ""           >> "$OUT/api-routes.txt"
  done

# Express / Fastify / generic router files
grep -rl \
  --include="*.ts" --include="*.js" \
  --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=.next --exclude-dir=audit-raw --exclude-dir=dist --exclude-dir=build --exclude-dir=coverage \
  -E "router\.(get|post|put|patch|delete)\s*\(" \
  . 2>/dev/null | sort | while read -r f; do
    echo "=== $f ===" >> "$OUT/api-routes.txt"
    cat "$f"          >> "$OUT/api-routes.txt"
    echo ""           >> "$OUT/api-routes.txt"
  done || true

# ---------------------------------------------------------------------------
# 6. External service calls
# ---------------------------------------------------------------------------
echo ">> [6/14] external service calls"
grep -rn \
  --include="*.ts" --include="*.js" \
  --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=.next --exclude-dir=audit-raw --exclude-dir=dist --exclude-dir=build --exclude-dir=coverage \
  -E \
  "(fetch|axios|got|https?\.request)\s*\(|\
new\s+(Stripe|Resend|SendGrid|Twilio|OpenAI|Anthropic|Printful|Shopify|Klaviyo)|\
(S3Client|SESClient|SNSClient|SQSClient|DynamoDBClient|LambdaClient)\s*\(|\
supabase\.(from|rpc|storage|functions)|\
createClient\s*\(" \
  . 2>/dev/null \
  | grep -v -E "\.(test|spec)\.(ts|js)" \
  > "$OUT/external-calls.txt" || true

# ---------------------------------------------------------------------------
# 7. Auth patterns
# ---------------------------------------------------------------------------
echo ">> [7/14] auth patterns"
grep -rn \
  --include="*.ts" --include="*.js" \
  --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=.next --exclude-dir=audit-raw --exclude-dir=dist --exclude-dir=build --exclude-dir=coverage \
  -E \
  "(getSession|getServerSession|auth\(\)|currentUser|verifyToken|\
jwt\.(verify|sign)|supabase\.auth\.|clerk\.|nextauth|\
withAuth|requireAuth|isAuthenticated|isAuthorized|\
RLS|row.level.security)" \
  . 2>/dev/null \
  > "$OUT/auth-patterns.txt" || true

# ---------------------------------------------------------------------------
# 8. TypeScript types and domain models
# ---------------------------------------------------------------------------
echo ">> [8/14] types and domain models"
> "$OUT/types.txt"
find . \( \
  -path "*/types/*.ts" \
  -o -name "types.ts" \
  -o -name "types.d.ts" \
  -o -path "*/domain/*.ts" \
  -o -path "*/models/*.ts" \
  -o -path "*/entities/*.ts" \
  \) \
  -not -path '*/node_modules/*' -not -path '*/audit-raw/*' -not -path '*/.git/*' -not -path '*/dist/*' -not -path '*/build/*' -not -path '*/coverage/*' \
  -not -path '*/.next/*' \
  | sort | while read -r f; do
    echo "=== $f ===" >> "$OUT/types.txt"
    cat "$f"          >> "$OUT/types.txt"
    echo ""           >> "$OUT/types.txt"
  done

# ---------------------------------------------------------------------------
# 9. Config files
# ---------------------------------------------------------------------------
echo ">> [9/14] config files"
> "$OUT/config.txt"
for f in \
  next.config.js next.config.ts \
  tsconfig.json \
  vite.config.ts vite.config.js \
  webpack.config.js \
  tailwind.config.ts tailwind.config.js \
  supabase/config.toml \
  docker-compose.yml \
  Dockerfile \
  .eslintrc.js .eslintrc.json \
  jest.config.ts jest.config.js \
  vitest.config.ts; do
  [ -f "$f" ] && {
    echo "=== $f ==="
    cat "$f"
    echo ""
  } >> "$OUT/config.txt" || true
done

# ---------------------------------------------------------------------------
# 10. Test inventory
# ---------------------------------------------------------------------------
echo ">> [10/14] test inventory"
find . \( \
  -name "*.test.ts" -o -name "*.test.js" \
  -o -name "*.spec.ts" -o -name "*.spec.js" \
  -o -name "*.test.tsx" -o -name "*.spec.tsx" \
  \) \
  -not -path '*/node_modules/*' -not -path '*/audit-raw/*' -not -path '*/.git/*' -not -path '*/dist/*' -not -path '*/build/*' -not -path '*/coverage/*' \
  -not -path '*/.next/*' \
  | sort > "$OUT/test-inventory.txt"

echo "" >> "$OUT/test-inventory.txt"
echo "=== Test count by type ===" >> "$OUT/test-inventory.txt"
echo "unit:        $(grep -c '/unit/'        "$OUT/test-inventory.txt" || true)" >> "$OUT/test-inventory.txt"
echo "integration: $(grep -c '/integration/' "$OUT/test-inventory.txt" || true)" >> "$OUT/test-inventory.txt"
echo "contract:    $(grep -c '/contract/'    "$OUT/test-inventory.txt" || true)" >> "$OUT/test-inventory.txt"
echo "e2e:         $(grep -c '/e2e/'         "$OUT/test-inventory.txt" || true)" >> "$OUT/test-inventory.txt"
echo "regression:  $(grep -c '/regression/'  "$OUT/test-inventory.txt" || true)" >> "$OUT/test-inventory.txt"

# ---------------------------------------------------------------------------
# 11. Existing docs/ files
# ---------------------------------------------------------------------------
echo ">> [11/14] existing documentation"
> "$OUT/existing-docs.txt"
find . -path "./docs/*" \
  -not -path '*/node_modules/*' -not -path '*/audit-raw/*' -not -path '*/.git/*' -not -path '*/dist/*' -not -path '*/build/*' -not -path '*/coverage/*' \
  -not -path '*/audit-raw/*' \
  \( -name "*.md" -o -name "*.txt" \) \
  | sort | while read -r f; do
    echo "=== $f ==" >> "$OUT/existing-docs.txt"
    cat "$f"         >> "$OUT/existing-docs.txt"
    echo ""          >> "$OUT/existing-docs.txt"
  done

# ---------------------------------------------------------------------------
# 12. README
# ---------------------------------------------------------------------------
echo ">> [12/14] README"
> "$OUT/readme.txt"
for f in README.md README.txt README; do
  [ -f "$f" ] && { echo "=== $f ==="; cat "$f"; echo ""; } >> "$OUT/readme.txt" || true
done

# ---------------------------------------------------------------------------
# 13. Git history summary
# ---------------------------------------------------------------------------
echo ">> [13/14] git history"
git log --oneline -50 2>/dev/null > "$OUT/git-log.txt" \
  || echo "not a git repository" > "$OUT/git-log.txt"


# ---------------------------------------------------------------------------
# 14. Search discoverability inventory (heuristic, not a crawler)
# ---------------------------------------------------------------------------
echo ">> [14/14] search discoverability"
{
  echo "=== Candidate route, crawler and metadata files ==="
  find . -type f \( -name 'page.tsx' -o -name 'page.jsx' -o -name 'page.ts' -o -name 'page.js' -o -name 'layout.tsx' -o -name 'layout.jsx' -o -name 'robots.*' -o -name 'sitemap.*' -o -name 'llms.txt' -o -name 'middleware.*' -o -name 'proxy.ts' -o -name '*.html' \) \
    -not -path '*/node_modules/*' -not -path '*/.git/*' -not -path '*/.next/*' -not -path '*/audit-raw/*' -not -path '*/dist/*' -not -path '*/build/*' -not -path '*/coverage/*' | sort
  echo "=== Candidate search configuration references ==="
  grep -rnE --include='*.ts' --include='*.tsx' --include='*.js' --include='*.jsx' --include='*.html' --include='robots.txt' --include='*.xml' \
    --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=.next --exclude-dir=audit-raw --exclude-dir=dist --exclude-dir=build --exclude-dir=coverage \
    'generateMetadata|metadataBase|canonical|noindex|nofollow|application/ld\+json|schema.org|robots|sitemap|OAI-SearchBot|GPTBot|Googlebot|PerplexityBot|hreflang|redirects|SearchConsole' . 2>/dev/null || true
} > "$OUT/search-discoverability.txt"

# ---------------------------------------------------------------------------
# Summary
# ---------------------------------------------------------------------------
echo ""
echo "=== EXTRACTION COMPLETE ==="
echo ""
echo "Review every output for secrets and sensitive data before sharing. Heuristic scan only."
echo "Files written to $OUT/:"
ls -lh "$OUT/"
echo ""
echo "Next step:"
echo "  Open an AI session with your codebase and paste the governance"
echo "  onboarding audit prompt, referencing the files in $OUT/"
echo ""
echo "Baseline commit to record:"
git rev-parse HEAD 2>/dev/null || echo "no git commit found"
