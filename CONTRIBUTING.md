# Contributing to AVOTRONOM

Thanks for the interest. We accept PRs from anyone shipping useful code.

## Before you start

1. **Check the [roadmap](./ROADMAP.md)** to see what's actively being worked on.
2. **Check [open issues](https://github.com/AVOTRONOM/AVOT/issues)** to see if your idea is already discussed.
3. **For larger changes**, open an issue first to discuss approach. Saves both of us time.

## Development setup

```bash
git clone https://github.com/AVOTRONOM/AVOT.git
cd AVOT
pnpm install
pnpm build
```

If you're working on a single module, you can scope to it:

```bash
pnpm --filter @avotronom/cli build
pnpm --filter @avotronom/cli test
```

## Code style

- **TypeScript:** Use `strict: true`. No `any` without a comment explaining why.
- **Rust:** Run `cargo fmt` and `cargo clippy` before committing.
- **Imports:** Use absolute imports within a package, relative across packages.
- **Error handling:** Errors are values. No throwing inside library code unless it's truly exceptional.

## Commit messages

Use conventional commits style. Prefix with module name where applicable:

```
feat(cli): add wallet keygen command
fix(x402): handle expired tokens in middleware
docs(registry): document Token-2022 extensions used
chore: bump anchor to 0.31
roadmap: push Module 06 to Q1 2027
```

## Pull requests

1. Branch from `main`. Name your branch like `feat/cli-keygen` or `fix/x402-expired-tokens`.
2. Keep PRs focused. One PR = one logical change.
3. Add tests for new logic. We use `vitest` for TS, `cargo test` for Rust.
4. Update relevant docs (`docs/`, module READMEs).
5. Make sure CI passes before requesting review.

## What we won't merge

- Code that adds external dependencies without justification
- Speculative refactors that don't fix a specific issue
- "Improvements" to comments, formatting, or naming without functional change
- Anything that breaks the public API without an ADR explaining why

## Reporting security issues

**DO NOT** open a public issue for security vulnerabilities.

Email: security@avotronom.xyz (PGP key: TBA)

We aim to respond within 48 hours and will credit you in the fix release if you'd like.

## License

By contributing, you agree your contributions are licensed under MIT, same as the rest of the project.

---

Built with teeth. Shipped in public.
