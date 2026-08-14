#!/usr/bin/env bash
# D11/D12 sweep for the web template (phase 2).
#
# The phase-1 sweep did not cover web: D9 deferred the web templates, so the
# search was never run. This closes that hole.
#
# Two questions, not one:
#   1. Is there a good Next.js scaffold?  (the tooling question)
#   2. Does anything enforce Module boundaries in a web app?  (the real one)
#
# NOTE: qualifiers written inside the query string (`stars:>100`) are silently
# ignored by `gh search repos` — they must be flags. Verified 2026-08-13.
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
readonly REPO_ROOT
readonly OUT_DIR="${REPO_ROOT}/.search-cache"
readonly RAW="${OUT_DIR}/raw-web.jsonl"

readonly FRESH=">2026-02-01"
readonly FIELDS="fullName,stargazersCount,pushedAt,license,description,url,language,createdAt,forksCount"

log() { printf '%s\n' "$*" >&2; }

command -v gh >/dev/null || { log "error: gh not found"; exit 1; }
command -v jq >/dev/null || { log "error: jq not found"; exit 1; }

mkdir -p "$OUT_DIR"
: > "$RAW"

# run <label> <min-stars> [extra gh flags...]
run() {
  local label="$1" stars="$2"; shift 2
  local n
  if ! gh search repos --limit 100 --archived=false \
        --stars=">${stars}" --updated="$FRESH" \
        --json "$FIELDS" "$@" \
        > "${OUT_DIR}/tmpw.json" 2>"${OUT_DIR}/tmpw.err"; then
    log "FAIL  ${label}: $(tr -d '\n' < "${OUT_DIR}/tmpw.err")"
    return 0
  fi
  n="$(jq 'length' < "${OUT_DIR}/tmpw.json")"
  jq -c --arg q "$label" '.[] | . + {query: $q}' < "${OUT_DIR}/tmpw.json" >> "$RAW"
  log "ok    ${label}: ${n}"
  sleep 2
}

# --- question 1: Next.js and web scaffolds -----------------------------------
for topic in nextjs-template nextjs-boilerplate nextjs-starter next-template \
             nextjs-starter-kit react-template react-boilerplate \
             fullstack-template saas-template saas-boilerplate saas-starter \
             t3-stack create-t3-app turborepo-template monorepo-template; do
  run "web/topic/${topic}" 30 --topic="$topic"
done

# --- question 2: architecture discipline, any framework ----------------------
for topic in clean-architecture hexagonal-architecture domain-driven-design \
             modular-monolith vertical-slice-architecture onion-architecture \
             ports-and-adapters architecture-template; do
  run "arch/topic/${topic}" 30 --topic="$topic"
done

# --- free text, to catch repos that never set a topic ------------------------
run "web/text/next-app-router" 50 --language=typescript -- nextjs template app router
run "web/text/next-boilerplate" 50 --language=typescript -- next.js boilerplate typescript
run "arch/text/clean-next"      20 --language=typescript -- clean architecture nextjs
run "arch/text/modular-ts"      20 --language=typescript -- modular monolith typescript
run "arch/text/ddd-ts"          30 --language=typescript -- domain driven design template
run "arch/text/hex-ts"          20 --language=typescript -- hexagonal architecture typescript

rm -f "${OUT_DIR}/tmpw.json" "${OUT_DIR}/tmpw.err"

jq -s 'unique_by(.fullName)' < "$RAW" > "${OUT_DIR}/deduped-web.json"
log "---"
log "rows:   $(wc -l < "$RAW")"
log "unique: $(jq 'length' < "${OUT_DIR}/deduped-web.json")"
