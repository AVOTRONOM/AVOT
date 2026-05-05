# @avotronom/trident — Module 10

> Multi-agent security scanner for Solana programs. 500+ checklist across 19 domains. PDF report.

**Status:** ⏳ SOON

## What it does

Multi-agent security scanner for Solana programs. 500+ checklist across 19 domains. PDF report.

## Why this exists

Last module by design. We need the other 9 modules' code as test corpus. Trident scans Anchor programs for the kinds of bugs that lose money: bad signers, missing ownership checks, integer overflows, reentrancy via CPI.

## Plans

- [ ] 500+ rule definitions across 19 domains (signers, accounts, math, CPI, time, ...)
- [ ] Multi-agent orchestration (different agents specialize in different rule domains)
- [ ] PDF report generator for human review
- [ ] CLI integration: `avot audit <program-id>` or `<path>`
- [ ] Public scan dashboard for transparent audits


## Dependencies

This module will depend on:

- `@coral-xyz/anchor`


## Status

This package is **SOON**. The directory exists so contributors know it's on the roadmap. No implementation yet.

If you want to take a stab at it, open an issue tagged `module:trident` to claim a sub-task.

## License

MIT
