# AVOTRONOM — Architecture

This document describes how AVOTRONOM is structured, why those choices were made, and how the modules fit together.

## High-level shape

AVOTRONOM is a **monorepo of independent modules**. Each module:

- Lives in its own directory under `packages/`
- Has its own `package.json` and can be published independently
- Can be used standalone or composed with others
- Owns its own tests, docs, and types

The agent (Module 09) is the only module currently in production. The other 9 are scaffolded but in various states of development.

## Why a monorepo?

We considered three approaches:

1. **Polyrepo** — one repo per module
2. **Single big repo** — everything in `src/`
3. **Monorepo** — separate packages, shared tooling

We chose monorepo because:

- Modules share types (e.g. wallet types, connection types)
- Cross-module changes can land in a single PR
- Releases can be coordinated via `changesets`
- Contributors can clone once and see the whole protocol
- CI can run cross-module integration tests

## Module dependency graph

Some modules depend on others. Here's the rough graph:

```
agent (09) ────────────────► [depends on nothing — it's the front door]
cli (01) ──────────► registry (03), oracle (05), jupiter (06)
x402 (02) ─────────► registry (03)
casino (04) ───────► oracle (05), x402 (02)
oracle (05) ───────► [depends on nothing — wraps Pyth + ORAO]
jupiter (06) ──────► [depends on nothing — wraps Jupiter API]
registry (03) ─────► [depends on nothing — Token-2022 program]
agentmail (07) ────► registry (03)
blinks (08) ───────► [depends on nothing — Action standard]
trident (10) ──────► all of the above (it scans them)
```

Dependencies flow downward. Lower modules don't import upper modules.

## Cross-module conventions

### Wallet handling

Every module that touches Solana accepts a `Signer` interface:

```ts
interface Signer {
  publicKey: PublicKey
  signTransaction(tx: Transaction): Promise<Transaction>
  signAllTransactions(txs: Transaction[]): Promise<Transaction[]>
}
```

This matches `@solana/web3.js` `Signer`. Modules never assume a hardware wallet, never assume a hot wallet, never store private keys.

### Connection handling

Connections are passed in, never instantiated inside libraries:

```ts
import type { Connection } from '@solana/web3.js'

function doThing(connection: Connection, signer: Signer) { ... }
```

This makes testing easier and lets users plug in their own RPC.

### Errors

Each module exports a typed error union:

```ts
export type X402Error =
  | { kind: 'invalid_token' }
  | { kind: 'expired'; expiresAt: number }
  | { kind: 'upstream_failed'; cause: unknown }
```

We don't throw across module boundaries. Errors are returned.

## Why Solana?

Three reasons:

1. **400ms settlement.** Agent feedback loops feel native at this latency.
2. **$0.0005 per tx.** Micropayments become economically real.
3. **Token-2022.** Identity, reputation, transfer hooks are first-class.

We considered Ethereum L2s (Base, Optimism, Arbitrum). Their finality is closer to 2-12 seconds, which makes agent loops sluggish. Their fees are lower than mainnet but still 2-50x Solana's.

We considered Aptos and Sui. The tooling and ecosystem are smaller. Pyth is on Solana first.

## Why TypeScript + Rust split?

- **Rust** for on-chain programs (Anchor framework). No alternative — this is what Solana speaks.
- **TypeScript** for clients, SDKs, agent runtime. Best balance of safety and ecosystem.

We don't use TypeScript on-chain (impossible) and we don't use Rust for clients (overkill).

## Why Claude for the agent runtime?

Module 09 (the agent) uses Claude Sonnet 4.5 via Anthropic API. Reasons:

- **Tool use** is reliable and ergonomic
- **Context window** is large enough for the agent to remember an entire conversation
- **Cost** is low for Sonnet — typical chat is ~$0.005
- **Hosted API** means we don't run inference infrastructure

We considered self-hosted models (Llama, Mistral). Operationally too heavy for current scale.

## Build & release strategy

- **Per-package builds** via `pnpm -r build` (uses `tsc` for TS packages, `anchor build` for Rust)
- **Versioning** via [changesets](https://github.com/changesets/changesets) — each PR can include a changeset entry
- **Release** via tagged git commit triggers GitHub Action that publishes to npm
- **No bundling** at the library level. Consumers bundle when they ship.

## Testing strategy

- **Unit tests** with `vitest` (TS) or `cargo test` (Rust). Goal: every public function tested.
- **Integration tests** that spin up a local validator (`solana-test-validator`). Slow, run in CI only.
- **End-to-end tests** for the live agent: real Anthropic API calls with low-cost models, run nightly.

We don't aim for 100% coverage. We aim for "every code path that handles user money is tested".

## Open questions

These are things we haven't decided yet:

1. **Cross-chain bridging.** Tempting but adds attack surface. Not on roadmap.
2. **Agent autonomy level.** Currently the agent only chats. Should it be able to send transactions on behalf of users? Big decision.
3. **DAO formation.** Likely yes, but timing matters. Probably 2027.

These will get ADRs when decided. See [`docs/decisions/`](./decisions/) for the format.

---

*Last revised: 2026-05-05*
