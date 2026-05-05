# ADR-001: Monorepo over polyrepo

**Status:** Accepted
**Date:** 2026-04-28
**Deciders:** THE_OBSERVER

## Context

AVOTRONOM consists of 10 distinct modules. Each has its own scope, lifecycle, and potentially different team if/when contributors arrive.

We need to decide whether to host these as:

A. **Polyrepo** — 10 separate GitHub repos (one per module)
B. **Single repo, single package** — everything in `src/`
C. **Monorepo** — one repo, multiple packages under `packages/`

## Decision

We chose **C — Monorepo** with pnpm workspaces.

## Consequences

### Positive

- **Discoverability.** A new contributor clones one repo and sees the entire protocol. No hunting across 10 repositories.
- **Cross-module changes are atomic.** When Module 03 (Registry) ships a new version that Module 02 (x402) needs to integrate, both can land in a single PR.
- **Shared tooling.** One tsconfig base, one prettier config, one CI pipeline.
- **Coordinated releases.** Using `changesets` (planned), we can release related modules together.
- **Cross-module integration tests.** Tests that span modules can live in a top-level test directory.
- **Lower barrier to ship.** No need to set up 10 repos, 10 CI configs, 10 npm registries.

### Negative

- **CI runs are heavier.** Every push triggers all packages' typecheck/test. Mitigation: pnpm filters + Turborepo (future).
- **No per-module commit history isolation.** All commits land in one repo. Mitigation: conventional commits with module prefix (`feat(cli):`).
- **npm publishing requires care.** Need to ensure each package has its own `package.json` and version. Already handled by pnpm workspaces.

### Neutral

- Anyone wanting to fork a single module can do so by copying just that package's directory. Not as clean as polyrepo, but workable.

## Alternatives considered

### A. Polyrepo

Pros: Each module has its own commit history and issue tracker.

Cons: Coordination is hell. Every cross-module change is at least 2 PRs, often 3-4. Discoverability is bad.

### B. Single package

Pros: Simplest possible setup.

Cons: Can't publish modules independently. Users who want only the Jupiter wrapper would have to install the entire protocol. Unacceptable.

## When to revisit

If any single module grows beyond 50,000 lines of code or attracts a dedicated team that wants its own release cadence and governance, we revisit and possibly extract that module to its own repo.
