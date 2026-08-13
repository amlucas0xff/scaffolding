#!/usr/bin/env bash
# D11/D12 broad sweep.
# Freshness, license and star filters run server-side, via gh flags.
# NOTE: qualifiers written inside the query string (`stars:>100`) are silently
# ignored by `gh search repos` — they must be flags. Verified 2026-08-13.
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
readonly REPO_ROOT
readonly OUT_DIR="${REPO_ROOT}/.search-cache"
readonly RAW="${OUT_DIR}/raw.jsonl"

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
        > "${OUT_DIR}/tmp.json" 2>"${OUT_DIR}/tmp.err"; then
    log "FAIL  ${label}: $(tr -d '\n' < "${OUT_DIR}/tmp.err")"
    return 0
  fi
  n="$(jq 'length' < "${OUT_DIR}/tmp.json")"
  jq -c --arg q "$label" '.[] | . + {query: $q}' < "${OUT_DIR}/tmp.json" >> "$RAW"
  log "ok    ${label}: ${n}"
  sleep 2
}

# --- generic scaffold topics, per language -----------------------------------
for lang in typescript python go rust shell; do
  for topic in template boilerplate starter starter-template project-template \
               scaffold scaffolding starter-kit; do
    run "${lang}/${topic}" 100 --topic="$topic" --language="$lang"
  done
done

# --- niche topics: lower bar, since these are small by nature ----------------
for topic in cli-template typescript-template python-template go-template \
             rust-template cookiecutter-template copier-template \
             fastapi-template nextjs-template vite-template monorepo-template \
             npm-package-template python-package-template github-template \
             project-scaffold repo-template; do
  run "topic/${topic}" 30 --topic="$topic"
done

# --- free text, to catch repos that never set a topic ------------------------
run "text/ts-cli" 100 --language=typescript -- cli starter template
run "text/ts-lib" 100 --language=typescript -- library package template
run "text/py-cli" 50  --language=python -- cli template uv ruff
run "text/py-api" 100 --language=python -- fastapi template
run "text/go-cli" 50  --language=go -- cli template cobra
run "text/rs-cli" 50  --language=rust -- cli template clap

rm -f "${OUT_DIR}/tmp.json" "${OUT_DIR}/tmp.err"

jq -s 'unique_by(.fullName)' < "$RAW" > "${OUT_DIR}/deduped.json"
log "---"
log "rows:   $(wc -l < "$RAW")"
log "unique: $(jq 'length' < "${OUT_DIR}/deduped.json")"
