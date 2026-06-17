# Flatpay Presentation Starter — Claude Code context

A template for building **Flatpay presentation microsites**. When someone clones this
and opens it in Claude Code, you help them turn a brief into a polished, on-brand
presentation and ship it to `presentations.flatpay.dev`.

Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind v4,
`@flatpay-dk/portal-ui`, `@flatpay-dk/lab-kit`, `@flatpay-dk/tailwind-preset`.

Dev server: `pnpm dev` → `http://localhost:3002`. Build check: `pnpm build` (runs
typecheck). Package manager is **pnpm**. Private `@flatpay-dk/*` packages install
via `GITHUB_TOKEN` (see README → Private packages).

## What you're building

Every presentation is one of three shapes. Pick the one that fits the brief; don't
force a dashboard when a deck is wanted.

- **Slide deck** — keyboard-driven, one idea per slide, big type. For meetings / all-hands.
- **Data-report microsite** — editorial long-read. Chapters, charts, a clear argument
  top to bottom. Meant to be *read*.
- **Data-dashboard microsite** — interactive, persistent filters across the top,
  key metrics down the side, live or baked data.

**Plan first.** This is plan-mode work — understand the brief, the audience, and the
data before writing code. Pull in everything the user offers: PostHog project/SQL
URLs, screenshots of a layout to match, Figma frames (read them directly), Linear
issues, or a reference `lab-pres-*` project folder. When the data is real, fetch it;
never fabricate numbers in a presentation — Flatpay's audience notices.

## Design Context

### Audience

Internal Flatpay — executives, senior leadership, product, country leads. Sophisticated
viewers who will notice if a number doesn't add up or the craft is sloppy. Most
presentations are `noindex, nofollow` internal tools.

### Brand personality

**Composed, credible, exacting.** Showcase-quality craft, but "impressive" means quiet
confidence, not flash. Intellectual honesty in the data — partial periods flagged,
estimates labelled, sources cited — is itself a brand signal. The design carries that
same honesty.

### Aesthetic direction — the system is binding

Built on `@flatpay-dk/portal-ui` + `@flatpay-dk/lab-kit`. All token choices are binding:

- **Type:** display / H1 in *Founders Grotesk* (`font-display`), authored sentence-case
  and uppercased at render (`uppercase`). Everything else in Inter Tight (the default
  `font-sans`); Martian Mono (`font-mono`) for code/data only. These are deliberate
  brand decisions — the generic impeccable font bans do **not** apply here.
- **Color:** token-first, **never hard-coded hex**. Use the preset's semantic
  utilities — `bg-background`, `text-foreground`, `bg-card`, `text-card-foreground`,
  `text-muted-foreground`, `bg-muted`, `border`. Blurple / `discovery` tokens are for
  "look here / Discovery" states only, not a general accent.
- **Borders before shadows.** Full borders and background tints; no drop shadows, and
  no side-stripe accent borders (absolute ban).
- **Spacing:** stay on the 4pt grid — use Tailwind spacing utilities (`p-4`, `gap-6`,
  `py-12`), no arbitrary `p-[13px]` values.
- **Status is always paired with text or a glyph**, never color alone.
- **Theme:** light default, dark available — the toggle is wired. All work must be
  dark-ready: semantic tokens only, never hard-coded hex. Verify both themes before shipping.

### Design principles

1. **The system is binding.** Token-first. New surfaces must look like they shipped from
   the Flatpay design system and must work the moment dark mode is toggled.
2. **Match register to format.** A deck is scannable and bold; a report is editorial and
   read top-to-bottom; a dashboard is dense and interactive. Serve the format.
3. **Honesty is the aesthetic.** Surface uncertainty plainly — partial periods, estimates
   vs measured, modelled figures. Precision is the polish.
4. **Restraint reads as premium.** Whitespace and type hierarchy do the work.
5. **Legibility at scale.** Clear hierarchy, ~70ch body, borders over shadows.

## Publishing convention

When the presentation is ready:

1. **Rename** the project folder to `lab-pres-<slug>` (e.g. `lab-pres-checkout-categories`).
2. **Deploy** to `<slug>.presentations.flatpay.dev` via the Vercel CLI / MCP. The Vercel
   project needs a `GITHUB_TOKEN` build env var to install the private `@flatpay-dk` packages.
3. **Fill in the README frontmatter** — `name`, `creator` (GitHub username), `preview`
   (the deployed URL), `created` (the GitHub repo creation date, not the first commit).
4. **Create a public repo in the FLATPAY-DK org** and push. The hub directory lists every
   `lab-pres-*` repo with complete frontmatter within ~5 minutes.

Replace the starter's own frontmatter values on the renamed copy — don't ship a
presentation whose README still reads "Presentation Starter".

## Optional: password-protect a presentation

Presentations aren't auth-gated by default. If a deck needs gating (like the
`lab-pres-capital-funnel` report), add cookie-based auth with `AUTH_USERNAME` /
`AUTH_PASSWORD` / `AUTH_SECRET` env vars and Vercel middleware — ask and we'll wire it.

## House rules

- Run `pnpm build` before declaring done — it typechecks. Fix all errors.
- Keep `app/page.tsx` as the entry; replace its content with the presentation.
- Don't hard-code hex, don't add drop shadows or side-stripe borders, don't fabricate data.
