#!/usr/bin/env bash
# Everything CI runs, in CI order. Run this before pushing.
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

step() { printf '\n\033[1m==> %s\033[0m\n' "$1" >&2; }

step "gofmt"
gofmt -l . | tee /dev/stderr | (! read -r)

step "go vet"
go vet ./...

step "golangci-lint"
# Deliberately fatal when missing: an earlier version of this script skipped
# the linter when it was absent, and two wrapcheck failures reached CI.
if ! command -v golangci-lint >/dev/null; then
  printf 'golangci-lint is required. Install it with:\n' >&2
  printf '  go install github.com/golangci/golangci-lint/v2/cmd/golangci-lint@latest\n' >&2
  exit 1
fi
golangci-lint run

step "go test -race"
go test -race ./...

step "go build"
go build ./...

printf '\n\033[32mall checks passed\033[0m\n' >&2
