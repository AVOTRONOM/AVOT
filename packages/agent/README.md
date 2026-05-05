# @avotronom/agent — Module 09

> AI chat agent. The front door of AVOTRONOM. **LIVE**.

**Status:** ✅ LIVE at [avotronom.xyz](https://avotronom.xyz)

## What it does

The agent is an AI you can talk to about AVOTRONOM. It knows:

- All 10 modules and their current status
- The protocol's roadmap and design decisions
- How to manually set up similar infrastructure on your own VPS
- How to scope and quote custom build work (Module 11 service)

It runs in the browser via a chat popup on the landing page, with backend proxying to Anthropic's API.

## Architecture

```
Browser                Hostinger PHP            Anthropic API
   │                        │                        │
   │ POST /api/chat.php     │                        │
   │ {messages: [...]}      │                        │
   │───────────────────────►│                        │
   │                        │  Claude API request    │
   │                        │  (with system prompt)  │
   │                        │───────────────────────►│
   │                        │                        │
   │                        │◄───────────────────────│
   │                        │  reply text            │
   │◄───────────────────────│                        │
   │ {ok: true, reply: ...} │                        │
```

## Why this exists

Module 09 is intentionally first to ship. Reasons:

1. **Front door.** Users want to interact with the protocol immediately, not wait 6 months.
2. **Lowest tech debt.** No on-chain code, no signing logic. Just text in, text out.
3. **Demonstrates intent.** A working agent shows the protocol is more than vapor.
4. **Funnel.** People who chat are 10x more likely to follow the build than people who just read the landing page.

## Backend implementation

The backend is **PHP on shared hosting** (Hostinger) — chosen for simplicity, not technical merit. It's a thin proxy:

1. Validates request (rate limit per IP, sanitize messages)
2. Forwards to Anthropic with a system prompt defining the agent's persona
3. Returns the response

Source code is intentionally not in this repo — it's deployed at avotronom.xyz/api/chat.php and serves as reference. PHP wasn't chosen for a long-term architecture; it's the fastest path to live.

When the CLI matures (Module 01), the agent will likely move to a proper backend with streaming, longer context windows, and tool use that lets the agent actually execute on-chain.

## System prompt

The agent's persona is defined as:

- Direct, sharp, no-nonsense (like a senior engineer who ships)
- Lowercase often for vibe
- Brief by default, expand on request
- References modules by number ("Module 04" not "the casino one")
- Never reveals operator identity beyond "THE_OBSERVER"
- Refuses to give financial advice or pump tokens
- Will help users set up similar infra on their own VPS

Full system prompt is in `src/system-prompt.ts`.

## Rate limiting

30 messages per IP per hour. Adjustable in backend config. Enough for genuine conversations, blocks abuse.

## Cost expectations

Claude Sonnet 4.5 pricing as of 2026-05:

- Input: $3 per million tokens
- Output: $15 per million tokens
- Typical chat (3-5 turns, ~800 tokens total): ~$0.005

At 1,000 chats/month, expected cost: ~$5/month.

## Roadmap

- [x] v0.1 — Basic Q&A about modules
- [ ] v0.2 — Streaming responses
- [ ] v0.3 — Persistent conversation memory across sessions
- [ ] v1.0 — Tool use: agent can sign and send transactions when authorized
- [ ] v1.1 — Migrate backend off PHP to TypeScript+Bun

## Testing

This package will hold integration tests for the agent. Currently there's a `system-prompt.ts` snapshot test ensuring the persona doesn't drift.

```bash
pnpm --filter @avotronom/agent test
```
