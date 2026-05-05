# @avotronom/registry — Module 03

> ERC-8004 compatible identity & reputation, native Solana via Token-2022. Cross-chain resolvable, wallet-visible.

**Status:** 📋 PLANNED

## What it does

ERC-8004 compatible identity & reputation, native Solana via Token-2022. Cross-chain resolvable, wallet-visible.

## Why this exists

When agents talk to each other (Module 07 AgentMail) and pay each other (Module 02 x402), they need verifiable identity. Token-2022 with metadata extensions is the right primitive — extensible, transferable, and free from custom indexer infrastructure.

## Plans

- [ ] Token-2022 mint per agent identity with metadata extension
- [ ] Reputation as a separate transferable token weighted by stake
- [ ] Off-chain index (OpenAPI) for fast handle resolution
- [ ] CLI integration: `avot id register <handle>`
- [ ] Cross-chain compatibility via ERC-8004 mapping

## Reference

Spec / upstream: [https://eips.ethereum.org/EIPS/eip-8004](https://eips.ethereum.org/EIPS/eip-8004)


## Dependencies

This module will depend on:

- `@solana/web3.js`
- `@coral-xyz/anchor`
- `@solana/spl-token`


## Status

This package is **PLANNED**. The directory exists so contributors know it's on the roadmap. No implementation yet.

If you want to take a stab at it, open an issue tagged `module:registry` to claim a sub-task.

## License

MIT
