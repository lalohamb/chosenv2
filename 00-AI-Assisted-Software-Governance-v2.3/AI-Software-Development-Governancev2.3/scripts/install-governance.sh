#!/usr/bin/env bash
# Governance Toolkit 2.3 — run from extracted distribution, not production.
set -euo pipefail
umask 022
fail() { printf 'ERROR: %s\n' "$*" >&2; exit 1; }
usage() { printf '%s\n' 'Usage: bash /path/to/toolkit/scripts/install-governance.sh [--dry-run|--verify|--upgrade] [--target PROJECT_ROOT]' 'Default target: current directory. Requires an existing Git repository root (an unborn branch is allowed).' 'Default install refuses differing files; --upgrade explicitly replaces managed files after backing them up outside the repository.'; }
mode=install; target=$PWD
while (( $# )); do
  case "$1" in
    --dry-run|--verify|--upgrade) [[ $mode == install ]] || fail 'Choose one mode'; mode=${1#--}; shift;;
    --target) [[ $# -ge 2 ]] || fail 'Missing target'; target=$2; shift 2;;
    -h|--help) usage; exit 0;;
    *) fail "Unknown argument: $1";;
  esac
done
for cmd in git cmp mkdir cp chmod grep mktemp bash; do command -v "$cmd" >/dev/null || fail "Missing command: $cmd"; done
source_root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd -P)
[[ -d $target ]] || fail 'Target directory does not exist'
target=$(cd -- "$target" && pwd -P)
[[ $target != "$source_root" && $source_root != "$target/"* ]] || fail 'Extract the toolkit outside the target repository first'
cd -- "$target"
root=$(git rev-parse --show-toplevel 2>/dev/null) || fail 'Target must be an existing Git repository; initialize Git separately if approved'
[[ $(cd -- "$root" && pwd -P) == "$target" ]] || fail 'Target must be the Git repository root'
[[ -z $(git ls-files -- docs/audit-raw/) ]] || fail 'Raw audit evidence is tracked; review exposure before installing'
# Reject symlinks and non-directory ancestors before any writes.
dirs=(docs docs/governance docs/governance/prompts docs/governance/templates scripts docs/reports docs/decisions docs/archive docs/archive/superseded-documents)
for d in "${dirs[@]}" docs/audit-raw; do
  [[ ! -L $d ]] || fail "Symlink not allowed: $d"
  [[ ! -e $d || -d $d ]] || fail "Not a directory: $d"
done
[[ ! -L .gitignore && ( ! -e .gitignore || -f .gitignore ) ]] || fail 'Unsafe .gitignore path'
shopt -s nullglob
srcs=(How-to-use.md AI-Assisted-Software-Development-Operating-Template.md VERSION.txt)
for f in "$source_root"/prompts/*.md "$source_root"/templates/*.md; do srcs+=("${f#"$source_root/"}"); done
srcs+=(scripts/audit-extract.sh)
[[ ${#srcs[@]} -eq 22 ]] || fail 'Incomplete or unexpected distribution (22 installable files expected)'
for scenario in A-NEW-APPLICATION B-EXISTING-APPLICATION C-CONTINUE-DEVELOPMENT D-SEO-GEO; do [[ -f $source_root/prompts/SCENARIO-$scenario.md ]] || fail "Missing scenario $scenario"; done
bash -n "$source_root/scripts/audit-extract.sh"
dests=(); conflicts=(); missing=(); changes=()
for f in "${srcs[@]}"; do
  [[ -f $source_root/$f && ! -L $source_root/$f ]] || fail "Missing or unsafe source: $f"
  if [[ $f == scripts/* ]]; then d=$f; else d=docs/governance/$f; fi
  dests+=("$d")
  [[ ! -L $d && ( ! -e $d || -f $d ) ]] || fail "Unsafe destination: $d"
  if [[ ! -e $d ]]; then missing+=("$d"); changes+=("$d"); printf 'CREATE %s\n' "$d"
  elif cmp -s -- "$source_root/$f" "$d"; then printf 'KEEP   %s\n' "$d"
  else conflicts+=("$d"); changes+=("$d"); printf 'DIFF   %s\n' "$d"; fi
done
ignore_ok() { git check-ignore -q -- docs/audit-raw/ && git check-ignore -q -- docs/audit-raw/baseline.txt; }
verify() {
  local i
  for i in "${!srcs[@]}"; do cmp -s -- "$source_root/${srcs[i]}" "${dests[i]}" || fail "Verification mismatch: ${dests[i]}"; done
  for d in "${dirs[@]}"; do [[ -d $d ]] || fail "Missing directory: $d"; done
  [[ -x scripts/audit-extract.sh ]] || fail 'Extractor is not executable'
  ignore_ok || fail 'Audit output is not effectively ignored'
  bash -n scripts/audit-extract.sh
  printf 'VERIFIED: Governance Toolkit v2.3 installed at %s\n' "$target"
}
if [[ $mode == verify ]]; then verify; exit 0; fi
if [[ $mode == dry-run ]]; then
  printf 'Dry run: %s new files, %s differing files. No changes made.\n' "${#missing[@]}" "${#conflicts[@]}"
  if ! ignore_ok; then printf 'Would add root audit exclusion to .gitignore.\n'; fi
  if (( ${#conflicts[@]} )); then printf 'Default installation would refuse conflicts; review diffs before --upgrade.\n'; fi
  exit 0
fi
if (( ${#conflicts[@]} )) && [[ $mode != upgrade ]]; then fail 'Differing managed files found. No changes made. Review diffs; use --upgrade only if approved.'; fi
# Back up only changed existing managed files and .gitignore before writes.
backup=''
if (( ${#conflicts[@]} )) || { [[ -f .gitignore ]] && ! ignore_ok; }; then
  backup=$(mktemp -d /tmp/governance-v2.3-backup.XXXXXXXX)
  chmod 700 "$backup"
  [[ $backup != "$target/"* ]] || fail 'Backup must be outside target'
  for d in "${conflicts[@]}"; do mkdir -p -- "$backup/$(dirname -- "$d")"; cp -p -- "$d" "$backup/$d"; done
  if [[ -f .gitignore ]]; then cp -p -- .gitignore "$backup/.gitignore"; fi
  printf 'Backup: %s (copy to secure durable storage if needed)\n' "$backup"
fi
trap 'printf "Installation interrupted or failed; inspect git status and any printed backup path. No automatic rollback.\n" >&2' ERR
mkdir -p -- "${dirs[@]}"
for i in "${!srcs[@]}"; do
  f=${srcs[i]}; d=${dests[i]}
  if ! cmp -s -- "$source_root/$f" "$d"; then
    # Replace via a fresh inode, avoiding writes through existing hard links.
    tmp=$(mktemp -- "$(dirname -- "$d")/.governance-install.XXXXXXXX")
    cp -- "$source_root/$f" "$tmp"; chmod 644 "$tmp"; mv -fT -- "$tmp" "$d"
  fi
done
chmod +x scripts/audit-extract.sh
if ! ignore_ok; then
  tmp=$(mktemp -- ./.governance-ignore.XXXXXXXX)
  if [[ -f .gitignore ]]; then cp -p -- .gitignore "$tmp"; else chmod 644 "$tmp"; fi
  printf '\n# Governance: local raw audit evidence\n/docs/audit-raw/\n' >> "$tmp"
  mv -fT -- "$tmp" .gitignore
fi
verify
printf '\nNext: review git status and approve the baseline. Choose Scenario A, B, C or D in docs/governance/prompts/.\nNo audit, Git commit, application modification, dependency installation or deployment was performed.\n'
