#!/usr/bin/env bash
# Widening pass. The first sweep returned 483 unique repos against a ~1000
# target (D12): the >100-star floor cut harder than expected. This lowers the
# floor and adds topics, appending to the same raw.jsonl before re-deduping.
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
readonly REPO_ROOT
readonly OUT_DIR="${REPO_ROOT}/.search-cache"
readonly RAW="${OUT_DIR}/raw.jsonl"

readonly FRESH=">2026-02-01"
readonly FIELDS="fullName,stargazersCount,pushedAt,license,description,url,language,createdAt,forksCount"

log() { printf '%s\n' "$*" >&2; }

run() {
  local label="$1" stars="$2"; shift 2
  local n
  if ! gh search repos --limit 100 --archived=false \
        --stars=">${stars}" --updated="$FRESH" \
        --json "$FIELDS" "$@" \
        > "${OUT_DIR}/tmp2.json" 2>"${OUT_DIR}/tmp2.err"; then
    log "FAIL  ${label}: $(tr -d '\n' < "${OUT_DIR}/tmp2.err")"
    return 0
  fi
  n="$(jq 'length' < "${OUT_DIR}/tmp2.json")"
  jq -c --arg q "$label" '.[] | . + {query: $q}' < "${OUT_DIR}/tmp2.json" >> "$RAW"
  log "ok    ${label}: ${n}"
  sleep 2
}

# same matrix, 20-star floor — catches the small-but-good tier
for lang in typescript python go rust shell; do
  for topic in template boilerplate starter starter-template scaffold starter-kit; do
    run "w:${lang}/${topic}" 20 --topic="$topic" --language="$lang"
  done
done

# additional topics missed by the first pass
for topic in create-app degit yeoman-generator hygen plop generator \
             skeleton seed bootstrap-template devcontainer-template \
             github-actions-template ci-template docker-template \
             fullstack-template api-template library-template \
             cli-boilerplate express-template hono-template; do
  run "w:topic/${topic}" 20 --topic="$topic"
done

# free text, wider
run "w:text/scaffold-ts"  20 --language=typescript -- scaffold boilerplate
run "w:text/uv-template"  10 --language=python -- uv template project
run "w:text/copier"       10 --language=python -- copier template
run "w:text/goreleaser"   20 --language=go -- template goreleaser
run "w:text/monorepo"     50 --language=typescript -- monorepo template turborepo
run "w:text/node-cli"     50 --language=javascript -- cli template node

rm -f "${OUT_DIR}/tmp2.json" "${OUT_DIR}/tmp2.err"

jq -s 'unique_by(.fullName)' < "$RAW" > "${OUT_DIR}/deduped.json"
log "---"
log "rows:   $(wc -l < "$RAW")"
log "unique: $(jq 'length' < "${OUT_DIR}/deduped.json")"
