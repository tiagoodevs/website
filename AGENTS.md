# AGENTS.md

Stock Create Next App portfolio: Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript.

## Commands

Use **bun** — `packageManager` is `bun@1.4.5` and the lockfile is `bun.lock`.

- `bun dev` — dev server (Turbopack) on http://localhost:3000
- `bun build` — production build
- `bun start` — serve the production build (run `bun build` first)
- `bunx tsc --noEmit` — the only typecheck available (`noEmit` is already set)

There are no lint or test scripts and no ESLint config. Don't run `next lint` or assume a test runner exists.

## Layout / architecture

- All source is in `src/`; the app is `src/app` (`layout.tsx` root layout, `page.tsx` home). The README is stale and says `app/page.tsx` — trust `src/app`.
- `@/*` resolves to `src/*` (`tsconfig.json`).
- No `pages/`, API routes, or state/data layer yet.

## Quirks

- Tailwind v4 is CSS-first: theme tokens live in `src/app/globals.css` via `@import "tailwindcss"` and `@theme inline`. There is no `tailwind.config.*`; don't add v3-style config.
- CSS is wired through the `@tailwindcss/turbopack` loader rule in `next.config.ts`; preserve it when touching that config.
- React Compiler is enabled (`reactCompiler: true`), so don't add manual `useMemo`/`useCallback` for memoization alone.
- Fonts are Geist loaded with `next/font` as CSS variables, mapped to Tailwind `font-sans`/`font-mono` in `globals.css`.
- `next-env.d.ts`, `.next/`, and `*.tsbuildinfo` are generated/gitignored — don't edit or commit them.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
