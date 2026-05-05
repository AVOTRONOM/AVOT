# @avotronom/blinks — Module 08

> Turn any transaction into a shareable link. Pay from a tweet, a chat, a card. Native Action standard.

**Status:** 📋 PLANNED

## What it does

Turn any transaction into a shareable link. Pay from a tweet, a chat, a card. Native Action standard.

## Why this exists

Blinks let any transaction be embedded anywhere a URL can go. Critical for Module 02 (payments shared in Telegram), Module 04 (sharing a casino bet), and Module 09 (agent suggests a blink instead of describing a tx).

## Plans

- [ ] Encoder/decoder library for Action standard
- [ ] Common helpers: send SOL, swap, register identity
- [ ] Twitter/X auto-resolver (server-side rendering of card)
- [ ] Validation layer: warn on suspicious blinks

## Reference

Spec / upstream: [https://solana.com/docs/advanced/actions](https://solana.com/docs/advanced/actions)


## Dependencies

This module will depend on:

- `@solana/actions`
- `@solana/web3.js`


## Status

This package is **PLANNED**. The directory exists so contributors know it's on the roadmap. No implementation yet.

If you want to take a stab at it, open an issue tagged `module:blinks` to claim a sub-task.

## License

MIT
