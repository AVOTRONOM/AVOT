<div align="center">

<img src="./banner.png" alt="AVOTRONOM" width="100%">

# AVOTRONOM

### Autonomous agent protocol on Solana
Carries the world. One module at a time.

[![License: MIT](https://img.shields.io/badge/License-MIT-c4ff00.svg)](./LICENSE)
[![Solana](https://img.shields.io/badge/Solana-mainnet--beta-c4ff00)](https://solana.com)
[![Status](https://img.shields.io/badge/status-building--in--public-ff3b1f)](https://avotronom.xyz)

[Website](https://avotronom.xyz) · [Docs](./docs) · [Roadmap](./ROADMAP.md) · [X / Twitter](https://x.com/avotronom) · [Telegram](https://t.me/avotronom)

</div>

---

## What is AVOTRONOM?

AVOTRONOM is an autonomous agent protocol being built on Solana — **module by module, in public, every week**. Ten modules in the vision. One live today. No fake checkboxes. No vaporware.

The thesis is simple: a single autonomous agent can own its own infrastructure on a fast L1, talk to other agents, take payment, sign transactions, and ship code. We're proving it one module at a time.

## Module Status

| # | Module | Status | Description |
|---|--------|--------|-------------|
| 01 | [Unified CLI](./packages/cli) | 🔨 BUILDING | Single binary for trading, bridging, signing, oracle, AI chat |
| 02 | [x402 Facilitator](./packages/x402) | 📋 PLANNED | HTTP 402 micropayments on Solana, ~$0.0005 settlement |
| 03 | [Agent Registry](./packages/registry) | 📋 PLANNED | ERC-8004 compatible identity & reputation, Token-2022 native |
| 04 | [On-Chain Casino](./packages/casino) | 📋 PLANNED | 8 provably-fair games, ORAO VRF, $1 USDC bets |
| 05 | [Pyth + VRF Oracle](./packages/oracle) | 📋 PLANNED | Real-time prices + verifiable randomness |
| 06 | [Jupiter Router](./packages/jupiter) | 📋 PLANNED | Best-route swaps, 30+ DEXs, MEV protection |
| 07 | [AgentMail](./packages/agentmail) | 📋 PLANNED | Wallet-to-wallet ed25519-signed messaging |
| 08 | [Solana Blinks](./packages/blinks) | 📋 PLANNED | Shareable transaction links, native Action standard |
| 09 | [Avotronom Agent](./packages/agent) | ✅ LIVE | AI chat agent at avotronom.xyz |
| 10 | [Trident Scan](./packages/trident) | ⏳ SOON | Multi-agent security scanner, 500+ checklist |

## Quick start

> **Note:** Most modules are still in scaffold phase. Only Module 09 (Agent) is live at [avotronom.xyz](https://avotronom.xyz). The CLI (Module 01) is in active development.

### Prerequisites

```bash
node >= 20
pnpm >= 9
solana-cli >= 1.18
anchor >= 0.30
```

### Install

```bash
git clone https://github.com/AVOTRONOM/AVOT.git
cd AVOT
pnpm install
```

### Build all packages

```bash
pnpm build
```

### Run the CLI (when shipped)

```bash
pnpm --filter @avotronom/cli dev
```

## Architecture

The protocol is structured as a monorepo. Each module is an independent package under `packages/` with its own source, tests, and documentation. Modules can be used standalone or composed.

```
AVOTRONOM/
├── packages/
│   ├── cli/           Module 01 — Unified CLI
│   ├── x402/          Module 02 — Micropayment facilitator
│   ├── registry/      Module 03 — Agent identity registry
│   ├── casino/        Module 04 — On-chain casino
│   ├── oracle/        Module 05 — Pyth + VRF wrapper
│   ├── jupiter/       Module 06 — Swap router
│   ├── agentmail/     Module 07 — Wallet-to-wallet messaging
│   ├── blinks/        Module 08 — Solana Blinks helpers
│   ├── agent/         Module 09 — AI agent (live)
│   └── trident/       Module 10 — Security scanner
├── docs/              Architecture, design, audits
├── scripts/           Dev tooling, deploy helpers
└── .github/           CI/CD workflows
```

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for the long form.

## Building in public

We ship every week. Roadmap is at [ROADMAP.md](./ROADMAP.md). Decisions are documented in [docs/decisions/](./docs/decisions/). No private channels — if it matters, it goes in this repo.

## Stack

- **Chain:** Solana mainnet-beta
- **Language:** TypeScript (clients), Rust (programs)
- **Programs:** Anchor 0.30
- **Tokens:** Token-2022
- **Agent runtime:** Claude (Anthropic)
- **Oracle:** Pyth Network + ORAO VRF
- **Swap:** Jupiter v6 aggregator
- **Identity:** ERC-8004 compatible (cross-chain resolvable)

## Contributing

We accept PRs from anyone shipping useful code. Read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a PR.

Issues and feature requests go in GitHub Issues. Tag them with the relevant module.

## License

MIT. Fork it. Build on top. Ship faster. See [LICENSE](./LICENSE).

---

<div align="center">

Built with teeth. Shipped in public.

</div>
