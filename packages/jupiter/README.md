# @avotronom/jupiter — Module 06

> Best-route swaps via Jupiter v6. SPL tokens, limit orders, DCA. Smart routing across 30+ DEXs. Jito MEV protection.

**Status:** 📋 PLANNED

## What it does

Best-route swaps via Jupiter v6. SPL tokens, limit orders, DCA. Smart routing across 30+ DEXs. Jito MEV protection.

## Why this exists

Jupiter is the canonical aggregator on Solana. We don't reinvent it — we wrap it ergonomically. Adds limit-order helpers, DCA scheduling, and MEV-protection toggle that the raw API doesn't expose cleanly.

## Plans

- [ ] Quote + swap helpers for synchronous use
- [ ] Limit-order builder backed by Jupiter Limit Order
- [ ] DCA scheduler (off-chain runner, on-chain settlement)
- [ ] Optional Jito bundle submission for MEV protection
- [ ] CLI: `avot trade swap` family

## Reference

Spec / upstream: [https://station.jup.ag/docs/apis/swap-api](https://station.jup.ag/docs/apis/swap-api)


## Dependencies

This module will depend on:

- `@jup-ag/api`
- `@solana/web3.js`


## Status

This package is **PLANNED**. The directory exists so contributors know it's on the roadmap. No implementation yet.

If you want to take a stab at it, open an issue tagged `module:jupiter` to claim a sub-task.

## License

MIT
