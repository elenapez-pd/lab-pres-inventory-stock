"use client";

import { useState } from "react";
import Image from "next/image";
import { COMPETITOR, HEURISTIC, LIGHTSPEED_MORE, LIGHTSPEED_SHOT, MERCHANTS, PEERS, SHOPIFY_SHOTS, SHOPIFY_TAKEAWAYS, SQUARE_SHOT, SUMUP_POINTS, ZETTLE_SHOTS, type Merchant, type Severity } from "@/lib/sources";

type Tab = "merchants" | "competitor" | "heuristic";

const TABS: { id: Tab; emoji: string; label: string; stat: string; blurb: string; tint: string }[] = [
  {
    id: "merchants",
    emoji: "🧑‍🍳",
    label: "Merchant research",
    stat: "6 visits, 1 strong",
    blurb: "Copenhagen, 18 Nov 2026",
    tint: "bg-info text-info-foreground border-transparent",
  },
  {
    id: "competitor",
    emoji: "🔍",
    label: "Competitor review",
    stat: "Tebi back office, 7 notes",
    blurb: "Captured 19 to 20 Nov 2026",
    tint: "bg-success text-success-foreground border-transparent",
  },
  {
    id: "heuristic",
    emoji: "🧭",
    label: "Heuristic walkthrough",
    stat: "22 findings, 6 High",
    blurb: "Screens captured 23 Nov 2026",
    tint: "bg-warning text-warning-foreground border-transparent",
  },
];

const SEV_STYLE: Record<Severity, string> = {
  High: "bg-(--background-danger) text-(--text-danger) border-(--border-accent-red)",
  Medium: "bg-warning text-warning-foreground border-(--border-accent-yellow)",
  Low: "bg-muted text-muted-foreground border",
  "Open question": "bg-info text-info-foreground border-(--border-accent-blue)",
};

const STRENGTH_STYLE = {
  Strong: "bg-success text-success-foreground border-(--border-accent-green)",
  Thin: "bg-warning text-warning-foreground border-(--border-accent-yellow)",
  None: "bg-muted text-muted-foreground border",
} as const;

const SEVERITIES: ("All" | Severity)[] = ["All", "High", "Medium", "Low", "Open question"];

function Pill({ className, children }: { className: string; children: React.ReactNode }) {
  return <span className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${className}`}>{children}</span>;
}

const STRENGTHS: ("All" | Merchant["strength"])[] = ["All", "Strong", "Thin", "None"];

function Merchants() {
  const [filter, setFilter] = useState<"All" | Merchant["strength"]>("All");
  const list = MERCHANTS.filter((m) => filter === "All" || m.strength === filter);
  const count = (f: "All" | Merchant["strength"]) => (f === "All" ? MERCHANTS.length : MERCHANTS.filter((m) => m.strength === f).length);
  return (
    <div className="flex flex-col gap-8">
      <p className="max-w-[68ch] text-base leading-relaxed text-muted-foreground">
        Six merchants from the POS Customer Visits Report (first draft, not yet reviewed). Only one of them uses Flatpay inventory, so
        treat everything here as a lead, not a pattern.
      </p>
      <div role="group" aria-label="Filter by evidence strength" className="flex flex-wrap gap-2">
        {STRENGTHS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
              filter === f ? "border-foreground bg-foreground text-background" : "bg-card hover:border-foreground"
            }`}
          >
            {f === "All" ? "All" : `${f} evidence`} <span className="font-mono text-xs opacity-70">{count(f)}</span>
          </button>
        ))}
      </div>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {list.map((m) => (
          <li key={m.name} className="flex flex-col gap-4 rounded-lg border bg-card p-5">
            <div className="flex items-center justify-between gap-3">
              <h4 className="flex items-center gap-3 text-lg font-semibold">
                <span aria-hidden className="text-2xl">{m.emoji}</span>
                {m.name}
              </h4>
              <Pill className={STRENGTH_STYLE[m.strength]}>{m.strength}</Pill>
            </div>
            <ul className="flex flex-wrap gap-2">
              {m.chips.map((c) => (
                <li key={c} className="rounded-full border bg-background px-2.5 py-0.5 text-xs text-muted-foreground">{c}</li>
              ))}
            </ul>
            <p className="text-sm leading-relaxed">
              <span className="text-muted-foreground">What we heard: </span>
              {m.heard}
            </p>
            <p className="mt-auto rounded-md bg-muted px-3 py-3 text-sm leading-relaxed">
              <span aria-hidden>⭐ </span>
              {m.insight}
            </p>
            <p className="text-xs text-muted-foreground">Source: POS Customer Visits Report, 18 Nov 2026 (first draft)</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Competitor() {
  return (
    <div className="flex flex-col gap-8">
      <p className="max-w-[68ch] text-base leading-relaxed text-muted-foreground">
        Two flows from the Tebi back office, a hospitality product: Products and import, and Inventory. We have screens and our own notes,
        not merchant feedback on them. The “compare” line is where our current product differs.
      </p>
      <ol className="grid gap-4 md:grid-cols-2">
        {COMPETITOR.map((c, i) => (
          <li
            key={c.flow}
            className="flex flex-col gap-3 rounded-lg border bg-card p-5"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-full bg-success font-mono text-sm text-success-foreground">{i + 1}</span>
              <div>
                <p className="eyebrow text-muted-foreground">{c.step}</p>
                <h4 className="text-base font-semibold">{c.flow}</h4>
              </div>
            </div>
            <p className="text-sm leading-relaxed">{c.note}</p>
            {c.compare ? (
              <p className="rounded-md bg-background px-3 py-2 text-sm">
                <span className="font-medium">↔ Compare: </span>
                <span className="text-muted-foreground">{c.compare}</span>
              </p>
            ) : null}
          </li>
        ))}
      </ol>
      <div className="flex flex-col gap-6 border-t pt-8">
        <div className="flex flex-col gap-2">
          <h4 className="text-lg font-semibold">Other products worth reviewing</h4>
          <p className="max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
            A shortlist for small and mid-size retail. Based on public help-centre pages, not tested hands-on in a live account. Anything
            marked unverified is a gap in what we found, not proof the feature is missing.
          </p>
        </div>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PEERS.map((p) => (
            <li key={p.name} className="flex flex-col gap-4 rounded-lg border bg-card p-5">
              <div className="flex items-center justify-between gap-3">
                <h5 className="flex items-center gap-3 text-lg font-semibold">
                  <span aria-hidden className="text-2xl">{p.emoji}</span>
                  {p.name}
                </h5>
                <Pill className={p.tag === "Review first" ? "bg-success text-success-foreground border-(--border-accent-green)" : "bg-muted text-muted-foreground border"}>{p.tag}</Pill>
              </div>
              <ul className="flex flex-wrap gap-2">
                {p.chips.map((c) => (
                  <li key={c} className="rounded-full border bg-background px-2.5 py-0.5 text-xs text-muted-foreground">{c}</li>
                ))}
              </ul>
              <p className="text-sm leading-relaxed">
                <span className="text-muted-foreground">Worth looking at: </span>
                {p.look}
              </p>
              <p className="mt-auto rounded-md bg-muted px-3 py-3 text-sm leading-relaxed">
                <span aria-hidden>⭐ </span>
                {p.insight}
              </p>
              <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="text-muted-foreground underline underline-offset-2 hover:text-foreground">
                    {l.label} ↗
                  </a>
                ))}
              </p>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-4">
          <h4 className="text-lg font-semibold">What Shopify’s inventory looks like</h4>
          <p className="max-w-[68ch] text-sm leading-relaxed text-muted-foreground">Captured by the team in a Shopify admin demo store.</p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {SHOPIFY_TAKEAWAYS.map((t) => (
              <li key={t} className="rounded-lg bg-muted px-4 py-3 text-sm leading-relaxed">⭐ {t}</li>
            ))}
          </ul>
          <div className="grid items-start gap-6 md:grid-cols-2">
            {SHOPIFY_SHOTS.map((z) => (
              <figure key={z.src} className={`flex flex-col gap-2 ${z.w >= 1500 && z.h > 800 ? "md:col-span-2" : ""}`}>
                <Image src={z.src} alt={z.alt} width={z.w} height={z.h} style={{ maxWidth: z.w }} className="h-auto w-full rounded-lg border bg-card" />
                <figcaption className="text-sm text-muted-foreground">{z.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">Screens from Shopify’s admin, © Shopify, shown for internal comparison.</p>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="text-lg font-semibold">How Lightspeed handles negative stock</h4>
          <figure className="flex flex-col gap-2">
            <Image src={LIGHTSPEED_SHOT.src} alt={LIGHTSPEED_SHOT.alt} width={LIGHTSPEED_SHOT.w} height={LIGHTSPEED_SHOT.h} className="h-auto w-full rounded-lg border bg-card" />
            <figcaption className="max-w-[68ch] text-sm text-muted-foreground">
              Selling 10 of an item with less in stock shows a banner: it doesn’t have enough in stock, and completing the sale makes inventory negative. The sale isn’t blocked. Our POS warning works the same way.
            </figcaption>
          </figure>
          <p className="max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
            Then it shows up in two places. The item list shows the negative count, and a report lists every item with negative stock and the sale that caused it. That is how a merchant finds out what doesn’t add up.
          </p>
          <div className="grid items-start gap-4 md:grid-cols-2">
            {LIGHTSPEED_MORE.map((z) => (
              <figure key={z.src} className="flex flex-col gap-2">
                <Image src={z.src} alt={z.alt} width={z.w} height={z.h} className="h-auto w-full rounded-lg border bg-card" />
                <figcaption className="text-sm text-muted-foreground">{z.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">Screens from a Lightspeed demo video, © Lightspeed, shown for internal comparison.</p>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="text-lg font-semibold">What Square does differently</h4>
          <figure className="flex flex-col gap-2">
            <Image src={SQUARE_SHOT.src} alt={SQUARE_SHOT.alt} width={SQUARE_SHOT.w} height={SQUARE_SHOT.h} style={{ maxWidth: SQUARE_SHOT.w }} className="h-auto w-full rounded-lg border bg-card" />
            <figcaption className="max-w-[68ch] text-sm text-muted-foreground">
              Per item, the merchant picks how to track it. <strong>Track by availability</strong> is for prepared food that might sell out during the day. <strong>Track by stock count</strong> is for finished goods. Stock is also shown per location (committed, available, on hand).
            </figcaption>
          </figure>
          <p className="max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
            In the app, adjusting stock asks for the reason first, then the amount. The rest of Square’s inventory is basic and close to ours.
          </p>
          <p className="text-xs text-muted-foreground">Screen from Square’s dashboard, © Square, shown for internal comparison.</p>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="text-lg font-semibold">How SumUp structures stock</h4>
          <div className="grid gap-4 md:grid-cols-2">
            {SUMUP_POINTS.map((p, i) => (
              <div key={p.title} className={`flex flex-col gap-1.5 rounded-lg p-4 ${i === 0 ? "bg-info" : "bg-muted"}`}>
                <p className="text-sm font-semibold">{p.title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            From SumUp’s help centre, summarised for internal comparison. Not tested hands-on.{" "}
            <a href="https://help.sumup.com/en-GB/pos/articles/75000113849-stock-how-do-i-use-stock-" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-foreground">
              Source ↗
            </a>
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="text-lg font-semibold">What Zettle’s inventory looks like</h4>
          <div className="grid items-start gap-4 md:grid-cols-3">
            {ZETTLE_SHOTS.map((z) => (
              <figure key={z.src} className="flex flex-col gap-2">
                <Image src={z.src} alt={z.alt} width={z.w} height={z.h} className="h-auto w-full rounded-lg border bg-card" />
                <figcaption className="text-sm text-muted-foreground">{z.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Screens from Zettle’s help article, © Zettle by PayPal, shown for internal comparison.{" "}
            <a href="https://www.zettle.com/gb/help/articles/2771896-inventory" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-foreground">
              Source ↗
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

function Heuristic() {
  const [sev, setSev] = useState<"All" | Severity>("All");
  const [open, setOpen] = useState<string | null>(null);
  const list = HEURISTIC.filter((f) => sev === "All" || f.severity === sev);
  const count = (s: "All" | Severity) => (s === "All" ? HEURISTIC.length : HEURISTIC.filter((f) => f.severity === s).length);
  return (
    <div className="flex flex-col gap-8">
      <p className="max-w-[68ch] text-base leading-relaxed text-muted-foreground">
        A walkthrough of the current Product library, Stock import, Stock overview, Product details and Manual adjustments, in two accounts.
        Severity is a judgement from the screens. It isn’t validated with merchants or data.
      </p>
      <div role="group" aria-label="Filter by severity" className="flex flex-wrap gap-2">
        {SEVERITIES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSev(s)}
            aria-pressed={sev === s}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 ${
              sev === s ? "border-foreground bg-foreground text-background" : "bg-card hover:border-foreground"
            }`}
          >
            {s} <span className="font-mono text-xs opacity-70">{count(s)}</span>
          </button>
        ))}
      </div>
      <ul className="flex flex-col gap-2">
        {list.map((f) => {
          const isOpen = open === f.title;
          return (
            <li key={f.title} className="rounded-lg border bg-card motion-safe:transition-colors hover:border-foreground">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : f.title)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-4 px-4 py-3 text-left"
              >
                <Pill className={`w-28 shrink-0 justify-center ${SEV_STYLE[f.severity]}`}>{f.severity}</Pill>
                <span className="flex-1 text-sm font-medium">{f.title}</span>
                <span aria-hidden className={`text-muted-foreground motion-safe:transition-transform ${isOpen ? "rotate-90" : ""}`}>›</span>
              </button>
              {isOpen ? (
                <div className="grid gap-3 border-t px-4 py-3 text-sm sm:grid-cols-2">
                  <p>
                    <span className="eyebrow block text-muted-foreground">Heuristic</span>
                    {f.heuristic}
                  </p>
                  <p>
                    <span className="eyebrow block text-muted-foreground">In the prototype</span>
                    {f.proto ?? "Not addressed"}
                  </p>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function SourceExplorer() {
  const [tab, setTab] = useState<Tab>("merchants");
  return (
    <div className="flex flex-col gap-8">
      <div role="tablist" aria-label="Research sources" className="grid gap-4 md:grid-cols-3">
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`flex flex-col gap-2 rounded-lg border p-5 text-left motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-1 ${
                active ? t.tint : "bg-card hover:border-foreground"
              }`}
            >
              <span className="text-3xl" aria-hidden>{t.emoji}</span>
              <span className="text-lg font-semibold">{t.label}</span>
              <span className="font-mono text-sm">{t.stat}</span>
              <span className="text-xs opacity-80">{t.blurb}</span>
            </button>
          );
        })}
      </div>
      <div role="tabpanel">
        {tab === "merchants" ? <Merchants /> : null}
        {tab === "competitor" ? <Competitor /> : null}
        {tab === "heuristic" ? <Heuristic /> : null}
      </div>
    </div>
  );
}
