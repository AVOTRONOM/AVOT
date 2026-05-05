# @avotronom/cli — Module 01

> Unified CLI for AVOTRONOM. One binary. All modules.

**Status:** 🔨 BUILDING

## What it does

A single command-line tool that exposes every AVOTRONOM module:

- Trading (via Module 06 Jupiter)
- Wallet management (keygen, sign, send, balance)
- Identity registration (via Module 03 Registry)
- Bridging (cross-chain when ready)
- Oracle queries (via Module 05)
- Direct chat with the agent (via Module 09)

Built on top of [Solana Agent Kit](https://github.com/sendaifun/solana-agent-kit) — 60+ pre-built actions out of the box.

## Planned commands

```bash
# Wallet
avot wallet new                          # generate keypair
avot wallet balance                      # show SOL + token balances
avot wallet send <address> <amount>      # transfer

# Trade
avot trade quote <from> <to> <amount>    # get Jupiter quote
avot trade swap <from> <to> <amount>     # execute swap

# Identity
avot id register <handle>                # register on Module 03 Registry
avot id show <handle>                    # resolve handle to wallet

# Oracle
avot oracle price <feed>                 # get Pyth price
avot oracle vrf                          # request ORAO VRF

# Agent
avot ask "<prompt>"                      # one-shot chat
avot chat                                # interactive REPL

# Modules
avot modules                             # list all module status
avot status                              # show node + agent status
```

## Build status

This package is in scaffold phase. Tracking issues:

- [ ] Pick CLI framework (commander vs yargs vs cleye) — leaning cleye
- [ ] Wire up `@solana/web3.js` and `@coral-xyz/anchor`
- [ ] Implement keypair storage (file-based, encrypted)
- [ ] Implement plugin loader so each module can register its own commands
- [ ] First command: `avot wallet new`

## Stack

- TypeScript
- Node 20+
- `@solana/web3.js`
- `@coral-xyz/anchor`
- `solana-agent-kit` (peer dep)
- Plugin system inspired by `oclif`

## Design notes

The CLI is not just a wrapper — it's the **canonical entry point** for the protocol. When the CLI is mature, every module becomes addressable through one command structure. This means:

1. New modules ship as plugins, not new binaries
2. Help text and discovery work uniformly across modules
3. Scripting AVOTRONOM becomes trivial (`avot wallet send ... | xargs avot trade swap`)

## Contributing

This module needs the most help right now. If you want to ship code, this is where to start. Open an issue tagged `module:cli` to claim a task.
