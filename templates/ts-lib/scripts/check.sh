#!/usr/bin/env bash
# Everything CI runs, in CI order. Run this before pushing.
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

step() { printf '\n\033[1m==> %s\033[0m\n' "$1" >&2; }

step "biome check"
pnpm check

step "typecheck"
pnpm typecheck

step "test"
pnpm test

step "build"
pnpm build

step "publint"
pnpm lint:package

printf '\n\033[32mall checks passed\033[0m\n' >&2
