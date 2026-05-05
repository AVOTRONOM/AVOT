# @avotronom/casino — Module 04

> 8 games: Crash, Plinko, Dice, Coinflip, Roulette, Slots, Mines, Limbo. ORAO VRF. $1 USDC bets. 5% house edge.

**Status:** 📋 PLANNED

## What it does

8 games: Crash, Plinko, Dice, Coinflip, Roulette, Slots, Mines, Limbo. ORAO VRF. $1 USDC bets. 5% house edge.

## Why this exists

Provably fair on-chain games are a real product on Solana — see Sanctum, Zeebit. We build it in part because it stress-tests Modules 02 (payment), 05 (VRF), and 06 (Jupiter for bet asset swaps).

## Plans

- [ ] Anchor programs for each game (8 total)
- [ ] Shared house wallet & treasury management contract
- [ ] ORAO VRF integration for randomness
- [ ] Frontend: minimal, fast, no wallet bloat
- [ ] Provably-fair seed reveal mechanism (post-game commit-reveal)

## Reference

Spec / upstream: [https://github.com/orao-network/solana-vrf](https://github.com/orao-network/solana-vrf)


## Dependencies

This module will depend on:

- `@coral-xyz/anchor`
- `@solana/web3.js`


## Status

This package is **PLANNED**. The directory exists so contributors know it's on the roadmap. No implementation yet.

If you want to take a stab at it, open an issue tagged `module:casino` to claim a sub-task.

## License

MIT
