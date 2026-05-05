# AVOTRONOM — Roadmap

This is a living document. Updated weekly with real progress, not aspirational dates.

**Last updated:** 2026-05-05
**Current sprint:** Module 01 — Unified CLI scaffolding

---

## Status legend

- ✅ **LIVE** — In production, accessible to users
- 🔨 **BUILDING** — Active development, code in `packages/` directory
- 📋 **PLANNED** — Scoped, not yet started
- ⏳ **SOON** — Scoping phase
- 🧪 **EXPERIMENTAL** — Internal prototype only

---

## Milestone 0 — Foundation (Q2 2026) ✅

**Status: COMPLETE**

- [x] Project identity defined (AVOTRONOM, Carries the World)
- [x] Domain registered (avotronom.xyz)
- [x] Landing page deployed
- [x] Open-source repo bootstrapped (this one)
- [x] AI agent (Module 09) live and reachable
- [x] Stack chosen: Solana + Anchor + Token-2022 + Claude

---

## Milestone 1 — CLI shipping (Q2 2026) 🔨

**Status: IN PROGRESS**

The single most important module. When the CLI ships, every other module gets a shared entry point.

- [x] Repo scaffold + monorepo tooling (pnpm workspaces)
- [x] Package skeletons for all 10 modules
- [ ] CLI command parser (commander or yargs evaluation)
- [ ] Core wallet operations: keygen, sign, send, balance
- [ ] Solana Agent Kit integration (60+ pre-built actions)
- [ ] Plugin architecture: each module registers its own commands
- [ ] First public binary release (`avot --help` works)

**Target:** Public alpha by end of Q2 2026.

---

## Milestone 2 — Payment + Identity (Q3 2026)

Modules 02 (x402) and 03 (Registry). Both are infrastructure for everything else.

- [ ] **Module 02 (x402):** Public facilitator endpoint hosted at `pay.avotronom.xyz`
- [ ] **Module 02:** Reference SDK for accepting 402 payments
- [ ] **Module 03 (Registry):** Token-2022 program deployed to devnet
- [ ] **Module 03:** ERC-8004 compatibility layer
- [ ] **Module 03:** Reputation scoring algorithm v1

**Target:** Both modules live on devnet by end of Q3 2026.

---

## Milestone 3 — Trading + Oracle (Q4 2026)

Modules 05 (Oracle) and 06 (Jupiter Router). Required before Casino can launch.

- [ ] **Module 05:** Pyth feed wrapper with caching
- [ ] **Module 05:** ORAO VRF integration with retry logic
- [ ] **Module 05:** Switchboard fallback layer
- [ ] **Module 06:** Jupiter v6 client wrapper
- [ ] **Module 06:** Limit orders + DCA helpers
- [ ] **Module 06:** Jito MEV protection toggle

**Target:** Both live on mainnet-beta by end of Q4 2026.

---

## Milestone 4 — Casino (Q4 2026 → Q1 2027)

Module 04. Most complex single module — 8 game programs, settlement engine, house wallet.

- [ ] Crash game program + frontend
- [ ] Plinko game program + frontend
- [ ] Dice game program + frontend
- [ ] Coinflip game program + frontend
- [ ] Roulette game program + frontend
- [ ] Slots game program + frontend
- [ ] Mines game program + frontend
- [ ] Limbo game program + frontend
- [ ] Unified house wallet & treasury management
- [ ] Provably-fair seed reveal mechanism (post-game)

**Target:** Soft launch by end of Q4 2026, full launch Q1 2027.

---

## Milestone 5 — Communication + Distribution (Q1 2027)

Modules 07 (AgentMail) and 08 (Blinks).

- [ ] **Module 07:** Ed25519-signed message envelope spec
- [ ] **Module 07:** Reference inbox UI
- [ ] **Module 07:** Spam prevention (proof-of-work or stake-based)
- [ ] **Module 08:** Blink encoder/decoder library
- [ ] **Module 08:** Helper actions for common transactions
- [ ] **Module 08:** Twitter/X auto-resolver

**Target:** Q1 2027.

---

## Milestone 6 — Audit (Q2 2027)

Module 10 (Trident Scan). Last by design — needs the other modules' code as test corpus.

- [ ] 500+ check rule definitions across 19 domains
- [ ] Multi-agent orchestration framework
- [ ] PDF report generator
- [ ] CLI integration: `avot audit <program-id>`
- [ ] Public scan dashboard

**Target:** Q2 2027.

---

## Beyond v1 (2027+)

Things being thought about, not committed:

- Prediction markets (LMSR-based, similar to Polymarket on Solana)
- NFT gallery for agent-curated collections
- Agent-to-agent commerce: agents can buy services from other agents using x402
- Cross-chain bridges (only if the math is right)
- DAO formation tooling

---

## What's NOT on the roadmap

We're not doing these. Not now, not soon:

- ❌ NFT mints disconnected from the protocol
- ❌ Yield farming / vault products
- ❌ Lending markets (we'd integrate Kamino/Marginfi instead)
- ❌ A new L1 or L2
- ❌ Staking-only utility tokens

---

## How decisions get made

Architectural decisions are recorded as ADRs (Architecture Decision Records) in [`docs/decisions/`](./docs/decisions/). Major changes go through PR review with at least one external reviewer when possible.

Roadmap changes get a commit message starting with `roadmap:` so they're easy to grep.

---

*Built with teeth. Shipped in public.*
