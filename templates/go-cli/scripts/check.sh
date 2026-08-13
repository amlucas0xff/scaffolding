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
if command -v golangci-lint >/dev/null; then
  golangci-lint run
else
  printf 'golangci-lint not installed, skipping\n' >&2
fi

step "go test -race"
go test -race ./...

step "go build"
go build ./...

printf '\n\033[32mall checks passed\033[0m\n' >&2
