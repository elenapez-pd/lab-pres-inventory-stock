---
name: Presentation Starter
creator: derekfidler
preview: https://starter.presentations.flatpay.dev
created: 2026-06-17
---

# Flatpay Presentation Starter

A ready-to-run template for building **Flatpay presentation microsites** — slide
decks, data-report long-reads, and interactive dashboards — on the Flatpay Lab
design system. Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind
v4, and `@flatpay-miscellaneous/lab-kit`.

> New here? The full, no-experience-needed walkthrough lives at
> **[presentations.flatpay.dev/getting-started](https://presentations.flatpay.dev/getting-started)**.
> This README is the short version for when you already have the project open.

## Quickstart

```bash
pnpm install      # needs GITHUB_TOKEN in your env or ~/.npmrc — see "Private packages"
pnpm dev          # → http://localhost:3002
```

Or just tell Claude Code: **"Install dependencies and start the dev server."**

The starter page is a design-system launchpad: brand fonts, light/dark themes,
and the nav are already wired. Toggle the theme in the nav, then start building.

## Build your presentation

Open the project in Claude Code (`claude`), switch to **plan mode** (`Shift+Tab`),
and describe what you want. Give it as much context as you have — data-source URLs
(PostHog, dashboards, SQL), screenshots of a layout to match, a Figma link, a
Linear issue, or a reference project folder dragged into the prompt.

Presentations usually take one of three shapes:

- **Slide deck** — keyboard-driven, one idea per slide.
- **Data-report microsite** — editorial long-read, chapters and charts.
- **Data-dashboard microsite** — interactive, persistent filters, live or baked metrics.

The design system is **binding** — see `.impeccable.md` and `CLAUDE.md`. Use tokens,
never hard-coded hex; borders over shadows; status always paired with text.

## Deploy a preview

All Flatpay presentations live under `presentations.flatpay.dev`. Ask Claude:

> Use the Vercel CLI to create a new Vercel project and deploy it to
> `<slug>.presentations.flatpay.dev`.

(One-time Vercel setup is covered in the getting-started guide. The Vercel project
needs a `GITHUB_TOKEN` build env var so it can install the private `@flatpay-miscellaneous`
packages.)

## Publish to the directory

When it's ready, ask Claude to rename the project to `lab-pres-<slug>`, fill in the
README frontmatter, and push a repo to the **Flatpay-Miscellaneous** org. The hub at
`presentations.flatpay.dev` lists every `lab-pres-*` repo whose README frontmatter
has `name`, `creator`, and `preview` — so a finished README looks like:

```yaml
---
name: Checkout Categories
creator: your-github-username
preview: https://checkout-categories.presentations.flatpay.dev
created: 2026-06-17
---
```

> Replace the starter's frontmatter values (and everything below) with your own —
> don't ship a presentation that still says "Presentation Starter".

## Private packages

`@flatpay-miscellaneous/*` packages come from GitHub Packages. `pnpm install` reads a token
from `GITHUB_TOKEN` (CI/Vercel) or your `~/.npmrc` (local dev). You need a GitHub
Personal Access Token with `read:packages`, authorised for the Flatpay-Miscellaneous org —
the getting-started guide walks through this. Prefer plain language? Type `/product-assistant:setup-github`
in Claude Code (from the `product-assistant` plugin) and choose "publish presentations".

## Project structure

```
app/
  layout.tsx          Root layout — fonts + pre-paint theme boot
  page.tsx            The starter launchpad page (replace with your presentation)
  globals.css         Tailwind v4 + @flatpay-miscellaneous/lab-kit/tailwind.css
  fonts.ts            Founders Grotesk (display) + Inter Tight / Martian Mono
  fonts/              Licensed Founders Grotesk binaries
components/
  starter-nav-bar.tsx LabNavBar wrapper
  theme-toggle.tsx    Light/dark toggle (data-theme on <html>)
CLAUDE.md             Project context + design system for Claude Code
AGENTS.md             Same essentials for other AI agents
.impeccable.md        Design-system bindings for the impeccable skills
```
