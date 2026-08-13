#!/usr/bin/env bash
# Recreate references/ from the D7 table in DECISIONS.md.
# References are read-only study material: shallow clones, never committed.
set -euo pipefail

# assigned separately from `readonly` so shellcheck SC2155 stays quiet
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
readonly REPO_ROOT
readonly REF_DIR="${REPO_ROOT}/references"

# area/repo — keep in sync with the D7 table in DECISIONS.md
readonly REFS=(
  "ts-cli/anomalyco/opencode"
  "ts-cli/earendil-works/pi"
  "ts-lib/mattpocock/ts-reset"
  "ts-lib/sindresorhus/np"
  "ts-lib/sindresorhus/execa"
  "ts-lib/antfu/eslint-config"
  "ts-lib/unjs/unbuild"
  "python/astral-sh/uv"
  "python/astral-sh/ruff"
  "python/simonw/python-lib"
  "python/simonw/click-app"
  "python/python-attrs/attrs"
  "python/hynek/structlog"
  "go-cli/goreleaser/goreleaser"
  "go-cli/charmbracelet/bubbletea"
  "go-cli/charmbracelet/gum"
  "go-cli/spf13/cobra"
  "rust-cli/BurntSushi/ripgrep"
  "rust-cli/clap-rs/clap"
)

log() { printf '%s\n' "$*" >&2; }
die() { log "error: $*"; exit 1; }

command -v git >/dev/null || die "git not found"

mkdir -p "$REF_DIR"

for entry in "${REFS[@]}"; do
  area="${entry%%/*}"
  repo="${entry#*/}"
  dest="${REF_DIR}/${area}/${repo##*/}"

  if [[ -d "${dest}/.git" ]]; then
    log "update  ${repo}"
    git -C "$dest" fetch --depth 1 origin HEAD --quiet
    git -C "$dest" reset --hard FETCH_HEAD --quiet
  else
    log "clone   ${repo}"
    mkdir -p "$(dirname "$dest")"
    git clone --depth 1 --single-branch --quiet \
      "https://github.com/${repo}.git" "$dest"
  fi

  sha="$(git -C "$dest" rev-parse --short HEAD)"
  printf '%s\t%s\t%s\n' "$area" "$repo" "$sha"
done
