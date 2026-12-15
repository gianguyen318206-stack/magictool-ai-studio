# Contributing to MagicTool AI Studio

Thank you for your interest in contributing to **MagicTool AI Studio**!

## Development Workflow

1. **Fork** the repository and clone your fork locally.
2. Create a feature or fix branch from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. Install dependencies and copy `.env.example` if needed:
   ```bash
   npm install
   cp .env.example .env.local
   ```
4. Make your changes cleanly with TypeScript types preserved.
5. Run all verification checks before committing:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```
6. Open a **Pull Request** describing what changed and how you verified it.

## Guidelines

- **Never commit secrets:** Keep `.env*` files, API keys, private URLs, and machine-specific paths out of source control.
- **Keep offline-first compatibility:** Ensure features degrade gracefully when optional `AI_GATEWAY_*` or `NEXT_PUBLIC_SUPABASE_*` variables are not set.
- **Small, focused PRs:** Separate refactors, bug fixes, and new features whenever possible.
