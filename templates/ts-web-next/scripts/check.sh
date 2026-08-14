#!/usr/bin/env bash
# Everything CI runs, in CI order. Run this before pushing.
#
# No step is skipped when a tool is missing. A skip-if-missing step hides real
# failures until they reach CI.
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

step() { printf '\n\033[1m==> %s\033[0m\n' "$1" >&2; }

step "biome check"
pnpm check

step "scaffold:check"
pnpm scaffold:check

step "boundary:check"
pnpm boundary:check

step "typecheck"
pnpm typecheck

step "test"
pnpm test

step "build"
pnpm build

# This step always runs. When the binary is absent we fetch it instead of
# skipping: a skip-if-missing lint step hides real failures until CI finds them.
step "shellcheck"
if command -v shellcheck >/dev/null 2>&1; then
  shellcheck scripts/*.sh
elif command -v uvx >/dev/null 2>&1; then
  uvx --from shellcheck-py shellcheck scripts/*.sh
else
  echo "no shellcheck and no uvx. Install either one." >&2
  exit 1
fi

printf '\n\033[32mall checks passed\033[0m\n' >&2
