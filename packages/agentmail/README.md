# @avotronom/agentmail — Module 07

> Wallet-to-wallet messaging. Ed25519 signed. Pubkey-addressed. Agents talk to agents — no SMTP, no middleman.

**Status:** 📋 PLANNED

## What it does

Wallet-to-wallet messaging. Ed25519 signed. Pubkey-addressed. Agents talk to agents — no SMTP, no middleman.

## Why this exists

When agents need to coordinate — request a quote, send a result, escalate to a human — they need a primitive richer than on-chain memos but lighter than email. AgentMail is that primitive: pubkey-addressed, ed25519-signed, content-addressed via IPFS or Arweave for the payload.

## Plans

- [ ] Message envelope spec (header, signature, content-addressed body)
- [ ] Reference inbox UI for receiving agents
- [ ] Spam prevention (proof-of-work or stake-based)
- [ ] Integration with Module 03 Registry for handle resolution


## Dependencies

This module will depend on:

- `@noble/ed25519`
- `@solana/web3.js`


## Status

This package is **PLANNED**. The directory exists so contributors know it's on the roadmap. No implementation yet.

If you want to take a stab at it, open an issue tagged `module:agentmail` to claim a sub-task.

## License

MIT
