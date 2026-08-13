.DEFAULT_GOAL := check
BINARY := app

.PHONY: build
build:
	go build -o bin/$(BINARY) ./cmd/app

.PHONY: test
test:
	go test -race ./...

.PHONY: lint
lint:
	go vet ./...
	golangci-lint run

.PHONY: fmt
fmt:
	go fmt ./...

.PHONY: snapshot
snapshot:
	goreleaser release --snapshot --clean

.PHONY: check
check: fmt lint test build

.PHONY: clean
clean:
	rm -rf bin dist
