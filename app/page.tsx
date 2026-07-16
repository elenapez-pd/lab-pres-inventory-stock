import { StarterNavBar } from "@/components/starter-nav-bar";
import { designSystemStats } from "@/lib/design-system-stats";

const SHAPES: { title: string; blurb: string; prompt: string }[] = [
  {
    title: "Slide deck",
    blurb:
      "A keyboard-driven deck for a meeting or all-hands. Sections, big type, one idea per slide.",
    prompt:
      "Build a slide deck presenting <topic> to <audience>. Dark, keyboard-navigable, one idea per slide.",
  },
  {
    title: "Data report microsite",
    blurb:
      "An editorial long-read built around findings. Chapters, charts, and a clear argument top to bottom.",
    prompt:
      "Build a data-report microsite analysing <dataset> for <audience>, structured as chapters with charts.",
  },
  {
    title: "Data dashboard microsite",
    blurb:
      "An interactive dashboard with persistent filters and live or baked metrics across the top and side.",
    prompt:
      "Build an interactive dashboard for <metric> with filters across the top, like the capital-funnel report.",
  },
];

export default function Home() {
  return (
    <>
      <StarterNavBar />
      <main className="mx-auto max-w-4xl px-6 py-16 sm:px-8 sm:py-24">
        <header className="flex flex-col gap-4">
          <p className="eyebrow text-muted-foreground">Flatpay Lab · Presentation starter</p>
          <h1 className="font-display text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl">
            You&apos;re ready to build a presentation.
          </h1>
          <p className="max-w-[58ch] text-base leading-relaxed text-muted-foreground">
            This is the Flatpay presentation starter. The design system is already
            wired in — Founders Grotesk for display, Inter Tight for everything else,
            light and dark themes, all on tokens from{" "}
            <code className="rounded bg-muted px-1 font-mono text-sm">
              @flatpay-dk/portal-ui
            </code>{" "}
            and{" "}
            <code className="rounded bg-muted px-1 font-mono text-sm">
              @flatpay-dk/lab-kit
            </code>
            . Toggle the theme in the nav to see it. Then describe what you want to
            Claude — it&apos;ll build on top of this.
          </p>
        </header>

        <section className="mt-16 flex flex-col gap-4">
          <h2 className="eyebrow text-muted-foreground">Three shapes a presentation takes</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {SHAPES.map((s) => (
              <article
                key={s.title}
                className="flex flex-col gap-3 rounded-lg border bg-card p-5 text-card-foreground"
              >
                <h3 className="text-base font-semibold">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.blurb}</p>
                <p className="mt-auto rounded-md border bg-muted px-3 py-2 font-mono text-xs leading-relaxed text-muted-foreground">
                  {s.prompt}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 flex flex-col gap-4">
          <h2 className="eyebrow text-muted-foreground">Next steps</h2>
          <ol className="flex flex-col gap-3">
            {[
              ["Brief Claude in plan mode", "Press Shift+Tab, then describe what you're building — paste data URLs, screenshots, Figma links, or a reference project folder."],
              ["Deploy a preview", "Ask Claude to deploy to <slug>.presentations.flatpay.dev. You get a shareable URL in seconds."],
              ["Publish to FLATPAY-DK", "Ask Claude to rename the project to lab-pres-<slug>, fill in the README frontmatter, and push. It appears in the Presentations directory within minutes."],
            ].map(([title, body], i) => (
              <li key={title} className="flex gap-4 rounded-lg border bg-card p-5">
                <span className="font-display text-2xl font-bold leading-none text-muted-foreground">
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold">{title}</span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{body}</span>
                </div>
              </li>
            ))}
          </ol>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Full walkthrough:{" "}
            <a
              href="https://presentations.flatpay.dev/getting-started"
              className="font-medium text-foreground underline underline-offset-2 hover:no-underline"
            >
              presentations.flatpay.dev/getting-started
            </a>
          </p>
        </section>

        <footer className="mt-16 flex flex-col gap-1 border-t pt-6">
          <p className="eyebrow text-muted-foreground">Installed</p>
          <p className="font-mono text-xs leading-relaxed text-foreground">
            @flatpay-dk/portal-ui v{designSystemStats.portalUiVersion} ·{" "}
            @flatpay-dk/lab-kit v{designSystemStats.labKitVersion} ·{" "}
            @flatpay-dk/tailwind-preset v{designSystemStats.tailwindPresetVersion}
          </p>
          <p className="font-mono text-xs leading-relaxed text-muted-foreground">
            {designSystemStats.componentCount} components · {designSystemStats.tokenCount} tokens
          </p>
        </footer>
      </main>
    </>
  );
}
