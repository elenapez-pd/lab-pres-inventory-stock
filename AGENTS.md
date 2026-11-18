# AGENTS.md — Flatpay Presentation Starter

A template for building **Flatpay presentation microsites** on the Flatpay Lab design
system. (Claude Code: see `CLAUDE.md` for the full version. Design system bindings:
`.impeccable.md`.)

## Stack & commands

- Next.js 16 (App Router), React 19, TypeScript, Tailwind v4.
- Design system: `@flatpay-miscellaneous/lab-kit`.
- Package manager: **pnpm**. Dev: `pnpm dev` → http://localhost:3002. Build (also
  typechecks): `pnpm build`. Run the build before declaring work done.
- Private `@flatpay-miscellaneous/*` packages install from GitHub Packages via a `GITHUB_TOKEN`
  (env on CI/Vercel, or `~/.npmrc` locally) with `read:packages`, authorised for Flatpay-Miscellaneous.

## What you're building

One of three shapes — match the brief: **slide deck** (keyboard-driven, one idea per
slide), **data-report microsite** (editorial long-read, chapters + charts), or
**data-dashboard microsite** (interactive, persistent filters, key metrics). Plan before
coding; pull in real context (PostHog, Figma, Linear, reference folders) and never
fabricate numbers.

## Design system is binding

- Type: Founders Grotesk for display (`font-display`, uppercased at render), Inter Tight
  (`font-sans`) for everything else, Martian Mono (`font-mono`) for code/data.
- Color: token-first, **never hard-coded hex** — `bg-background`, `text-foreground`,
  `bg-card`, `text-muted-foreground`, `bg-muted`, `border`. Blurple/`discovery` = Discovery states only.
- Borders before shadows — no drop shadows, no side-stripe accent borders.
- 4pt grid via Tailwind spacing utilities. Status always paired with text, never color alone.
- Light + dark both required — semantic tokens only; verify both themes.

## Publishing

1. Rename to `lab-pres-<slug>`. 2. Deploy to `<slug>.presentations.flatpay.dev` (Vercel;
project needs a `GITHUB_TOKEN` build env var). 3. Fill README frontmatter (`name`,
`creator`, `preview`, `created`). 4. Push a public repo to the **Flatpay-Miscellaneous** org — the
`presentations.flatpay.dev` directory lists it automatically. Replace the starter's own
frontmatter values on the renamed copy.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
