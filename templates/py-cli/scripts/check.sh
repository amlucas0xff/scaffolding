#!/usr/bin/env bash
# Everything CI runs, in CI order. Run this before pushing.
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

step() { printf '\n\033[1m==> %s\033[0m\n' "$1" >&2; }

step "ruff check"
uv run ruff check .

step "ruff format --check"
uv run ruff format --check .

step "mypy --strict"
uv run mypy

step "pytest"
uv run pytest

step "build"
uv build

printf '\n\033[32mall checks passed\033[0m\n' >&2
