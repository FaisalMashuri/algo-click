# Repository Guidelines

## Project Structure & Module Organization

This repository currently contains only `go.mod`, declaring the `dsa-visualizer` module. Add Go packages in directories that reflect their responsibilities; keep package names short and lowercase. Place tests alongside the code they exercise in files ending in `_test.go`. If the project gains static assets, keep them in a dedicated directory and document how they are used.

## Build, Test, and Development Commands

Run these commands from the repository root after adding Go packages:

- `go build ./...` — compile all packages.
- `go test ./...` — run all package tests.
- `go test -race ./...` — run tests with the race detector when supported.
- `go vet ./...` — check for common Go mistakes.
- `gofmt -w <file.go>` — format a changed Go file.

There is currently no application entry point or documented local run command. Add one here when an executable is introduced.

## Coding Style & Naming Conventions

Use standard Go formatting via `gofmt`, including its tab-based indentation. Follow Go conventions: use mixed-case identifiers, export names only when needed, and keep package names concise. Prefer small, focused packages and descriptive names for algorithms and data structures.

## Testing Guidelines

Use Go's standard `testing` package unless the project adopts another framework. Name test files `*_test.go` and test functions `TestXxx`; use table-driven tests where several inputs exercise the same behavior. Cover normal cases and relevant edge cases for each change. No coverage threshold is currently configured.

## Commit & Pull Request Guidelines

No Git history is available here to establish a commit convention. Use concise, imperative commit subjects that describe the change. Pull requests should explain the behavior changed, list verification commands and results, and link any relevant issue. Include screenshots or recordings for visible interface changes.
