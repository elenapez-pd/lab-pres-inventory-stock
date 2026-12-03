import Image from "next/image";
import { LabContentCard, LabPageHeader, LabSectionHeader } from "@flatpay-miscellaneous/lab-kit";
import { StarterNavBar } from "@/components/starter-nav-bar";
import { SourceExplorer } from "@/components/source-explorer";
import { PATTERNS, type PatternFit } from "@/lib/sources";
import { DECISIONS, NOT_DOING_TEXT, RESOURCES, type DecisionKind } from "@/lib/content";
import { OpenQuestions } from "@/components/open-questions";
import { EdgeCases } from "@/components/edge-cases";

type Shot = { src: string; alt: string; caption: string };

const STATS = [
  { value: "6", label: "Merchant visits", note: "1 of 6 uses Flatpay inventory", tint: "bg-info text-info-foreground" },
  { value: "7", label: "Competitor notes", note: "Tebi back office, two flows", tint: "bg-success text-success-foreground" },
  { value: "22", label: "Heuristic findings", note: "6 rated High", tint: "bg-warning text-warning-foreground" },
  { value: "10", label: "Open questions", note: "Q2 blocks the v1 line", tint: "bg-(--background-danger) text-(--text-danger)" },
];

const META = [
  { k: "Team", v: "POS" },
  { k: "Last updated", v: "2 December 2026" },
  { k: "Status", v: "Draft, for scoping v2" },
  { k: "Made with", v: "Clickable prototype (Next.js, Flatpay design system). Drafting supported by AI (Claude)." },
];

const FLOW: { step: string; title: string; body: string; shot: Shot }[] = [
  {
    step: "01",
    title: "Import with AI",
    body: "Upload a CSV, PDF or photo. Every detected field is editable in review. Products land on the Products page and are not tracked. Import never decides what to track.",
    shot: { src: "/shots/import-review-v2.png", alt: "Import review table with detected products", caption: "Import review: every detected field is editable." },
  },
  {
    step: "02",
    title: "Add to stock",
    body: "Tracking is a separate, explicit step: from the Stock page picker or as a bulk action on Products. Only tracked products appear on Stock.",
    shot: { src: "/shots/products-imported-v2.png", alt: "Products page with no stock column", caption: "Products: no stock column. Products are added to Stock from here or from the Stock page." },
  },
  {
    step: "03",
    title: "Manage the Stock page",
    body: "Summary tiles, search, category and status filters. Sorted Out of stock, then Low stock, then In stock, with a status badge on every row.",
    shot: { src: "/shots/stock-page-v2.png", alt: "Stock page with summary tiles and status badges", caption: "Stock page, sorted by urgency." },
  },
  {
    step: "04",
    title: "Adjust in bulk",
    body: "Add, Remove or Set to, with a before and after preview, a reason, and an optional low stock alert. Negative stock is allowed. The modal says the POS will warn at the till and let the sale through.",
    shot: { src: "/shots/adjust-negative-v2.png", alt: "Adjust modal warning that stock goes below zero", caption: "Negative stock: the modal says the POS will warn and let the sale through." },
  },
  {
    step: "05",
    title: "What the cashier sees",
    body: "When a sale would take stock to zero or below, the POS warns and lets the cashier add the item anyway. The sale is never stopped.",
    shot: { src: "/shots/pos-warning-v3.png", alt: "Mock-up of the POS warning: not enough in stock, cancel or add anyway", caption: "Mock-up of the POS warning. Illustration only, not the final POS design." },
  },
];

const EXTRA_SHOTS: Shot[] = [
  { src: "/shots/stock-empty-v2.png", alt: "Empty Stock page", caption: "Empty state for a new merchant." },
  { src: "/shots/product-page-v2.png", alt: "Product page with a Stock section", caption: "Product page: tracking switch, quantity and low stock alert. Stock history is out for now." },
  { src: "/shots/review-duplicates-v2.png", alt: "Import review with duplicate flags", caption: "Rows with a name that already exists are flagged." },
  { src: "/shots/duplicate-modal-v2.png", alt: "Duplicate warning on import", caption: "Warning on Import: skip duplicates or import anyway." },
];

const COVERS = [
  ["Low stock alert", "Edit a value in the table, then Save changes or Discard. Also editable in the bulk modal and while adjusting."],
  ["Daily low stock email", "Once a day, one email lists all low stock products. Copy only in the prototype. Nothing is sent on a day with nothing low."],
  ["Spreadsheet template", "Download a template for the import file."],
  ["Toasts", "Confirmations are toasts, not banners. Light, no layout shift."],
];


const V2 = [
  "Fast initial stock entry: inline quantity editing or a stocktake import",
  "Online and multi-location stock",
  "Import error resolution and summary by cause",
  "Loss by reason report",
  "Refund-to-stock rules (Q4)",
  "Staff permissions (Q6)",
  "Pagination and saved filters for large catalogues",
  "Stock for weighed products and other units",
  "Track by availability instead of count, per item, for prepared food (Square, SumUp one-day tracking)",
];

const NEXT = [
  "Answer Q2 with engineering (can the POS show the warning?), then lock the v1 line.",
  "Confirm with engineering what the POS can enforce (Q2, Q3).",
  "Agree the success metrics and events (Q7).",
];

const GAP_STATS = [
  { big: "1 of 6", text: "visited merchants uses Flatpay inventory. Everything strong rests on Roam Retail." },
  { big: "3 of 6", text: "have no catalogue, so stock fixes only reach merchants who have one." },
  { big: "0", text: "visited food and beverage merchants, while the audit screens use restaurant dishes." },
];

const CAN = [
  "Roam Retail counts by hand, it takes hours, stock goes negative, and the manager distrusts the numbers.",
  "The current product has 6 High usability problems, seen on screen in two accounts.",
  "Other tools (Tebi) start from an empty inventory and let you pick what to track.",
];

const CANT = [
  "That these problems are common. We have one merchant, not a pattern.",
  "How many merchants will track stock, or how often stock goes negative.",
  "That merchants prefer one daily email. It is a team recollection from one visit, not in the note.",
  "That severity ratings match what merchants feel. They are our judgement.",
  "Anything about food and beverage merchants.",
];

const THIN: [string, string, string][] = [
  ["Allow negative stock", "Roam says stock goes negative. Walkthrough test: Remove can go below zero.", "Low: one merchant"],
  ["One daily low stock email", "Team recollection from the Roam visit. Roam also liked low-stock emails.", "Low: one merchant, not in the note"],
  ["Import never tracks, file has no stock column", "An assumption. No visit says what the file contains.", "Unknown (Q5)"],
  ["Template download", "Roam was promised a CSV template. Walkthrough: no template or example.", "Medium: one merchant plus walkthrough"],
  ["Bulk Add to stock", "Walkthrough finding and the Tebi flow. No merchant asked for it.", "Medium: screens only"],
];

const CLOSE = [
  { title: "Review the visits report with its author", body: "Fill what the Roam note doesn’t state: their role, how negatives arose, whether they hit import errors, how many products they hold." },
  { title: "Talk to more merchants who track stock", body: "We have one. Recruit from merchants who use inventory today, and include at least one food and beverage merchant." },
  { title: "Test the prototype with merchants", body: "Run the five step flow with merchants who have a catalogue. Check the negative stock rule and the daily email wording." },
  { title: "Measure what already exists", body: "How many merchants track stock, and how often stock goes negative. This is the baseline Q7 asks for." },
];

function Shot({ shot }: { shot: Shot }) {
  return (
    <figure className="group flex flex-col gap-2">
      <Image
        src={shot.src}
        alt={shot.alt}
        width={1440}
        height={1000}
        className="h-auto w-full rounded-lg border"
      />
      <figcaption className="text-sm text-muted-foreground">{shot.caption}</figcaption>
    </figure>
  );
}

const JUMP: [string, string, string][] = [
  ["#sources", "Research and reviews", "🔍"],
  ["#patterns", "Patterns", "🧭"],
  ["#evidence-gap", "Evidence gap", "⚖️"],
  ["#built", "What we built", "🛠️"],
  ["#decisions", "Decisions", "✅"],
  ["#open", "Open questions", "❓"],
  ["#edge-cases", "Edge cases", "🧪"],
  ["#v2", "Scoping v2", "🚀"],
  ["#links", "Links", "🔗"],
];

const KIND_STYLE: Record<DecisionKind, string> = {
  Import: "bg-info text-info-foreground",
  "Stock rules": "bg-success text-success-foreground",
  Alerts: "bg-warning text-warning-foreground",
  Interface: "bg-muted text-foreground",
  Scope: "bg-(--background-danger) text-(--text-danger)",
};

const FIT_STYLE: Record<PatternFit, string> = {
  "We match": "bg-success text-success-foreground",
  Gap: "bg-warning text-warning-foreground",
  Later: "bg-info text-info-foreground",
};

function Section({ id, title, description, children }: { id: string; title: string; description?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="flex scroll-mt-24 flex-col gap-8 border-t pt-12">
      <LabSectionHeader id={`${id}-title`} title={title} description={description} />
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <StarterNavBar />
      <main className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-16 sm:px-8 sm:py-24">
        <header className="flex flex-col gap-10">
          <LabPageHeader
            eyebrow="Flatpay POS · Inventory"
            title="Inventory: from product list to stock you can trust"
            lead="Merchants import their products, choose which ones to track, and manage quantities and low stock alerts from one Stock page. This is what the research said, what the clickable prototype covers, and what we still need to decide to scope v2."
          />
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className={`flex flex-col gap-1 rounded-lg p-5 ${s.tint}`}
              >
                <dt className="eyebrow opacity-80">{s.label}</dt>
                <dd className="font-mono text-5xl font-medium tabular-nums">{s.value}</dd>
                <dd className="text-sm opacity-80">{s.note}</dd>
              </div>
            ))}
          </dl>
          <dl className="grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
            {META.map((m) => (
              <div key={m.k} className="flex flex-col gap-1">
                <dt className="eyebrow text-muted-foreground">{m.k}</dt>
                <dd>{m.v}</dd>
              </div>
            ))}
          </dl>
          <nav aria-label="On this page" className="flex flex-wrap items-center gap-2">
            <span className="eyebrow mr-1 text-muted-foreground">Jump to</span>
            {JUMP.map(([href, label, emoji]) => (
              <a key={href} href={href} className="rounded-full border bg-card px-4 py-1.5 text-sm font-medium motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 hover:border-foreground">
                {emoji} {label}
              </a>
            ))}
          </nav>
        </header>

        <Section
          id="sources"
          title="Three lenses on the problem"
          description="Where the findings come from. Pick a lens to see what it tells us, and how much weight it can carry."
        >
          <SourceExplorer />
          <LabContentCard
            tone="warning"
            eyebrow="A guardrail we changed"
            title="Prevent negative counts is now: allow negative stock, let the merchant decide"
          >
            <p>
              The research guardrail said to prevent negative counts. We reversed it: merchants sell before they count, so stock can go
              below zero. Instead of blocking the number, the POS warns at the till and lets the sale through.
            </p>
            <figure className="mt-4 flex flex-col gap-2 rounded-lg bg-info p-4">
              <p className="eyebrow">⚡ Lightspeed makes the same argument</p>
              <blockquote className="text-sm leading-relaxed">
                “What this feature does, is it visually shows you that something is off with your stock—it’s not adding up. It also makes
                it very fast and easy to detect what areas of your inventory require your attention without you having to do any lengthy
                digging or analyzing.
                <br />
                <br />
                To implement the negative inventory feature, head over to your settings and enable negative inventory under your optional
                modules. This will allow your inventory to go into the negatives and unlock the valuable Negative Inventory Report.”
              </blockquote>
              <figcaption className="text-xs text-muted-foreground">
                Lightspeed,{" "}
                <a
                  className="underline underline-offset-2"
                  href="https://www.lightspeedhq.com/blog/negative-inventory-report-find-stock-discrepancies-fast/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Negative inventory report
                </a>
                . Quoted for internal comparison.
              </figcaption>
            </figure>
          </LabContentCard>
        </Section>

        <Section
          id="patterns"
          title="What the competitors point to"
          description="Eight patterns that repeat across Shopify, Lightspeed, Square, SumUp and Zettle. From help pages and screens, not hands-on testing."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {PATTERNS.map((p) => (
              <div key={p.title} className="flex flex-col gap-3 rounded-lg border bg-card p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold">{p.title}</h3>
                  <span className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${FIT_STYLE[p.fit]}`}>{p.fit}</span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                <p className="text-xs text-muted-foreground">Seen in: {p.seen.join(", ")}</p>
                <p className="rounded-md bg-muted p-3 text-sm leading-relaxed">
                  <span className="eyebrow mr-2 text-muted-foreground">For us</span>
                  {p.forUs}
                </p>
              </div>
            ))}
          </div>
          <LabContentCard tone="info" eyebrow="The direction" title="We’re on the common path. The gaps are about food and modules, not basics.">
            <p>
              Five of the eight patterns are already in the prototype, and one is for later. The two gaps, tracking by availability and stock as a switch-on module,
              matter most for hospitality, and that is where our merchant evidence is thinnest.
            </p>
          </LabContentCard>
        </Section>

        <Section
          id="evidence-gap"
          title="The evidence gap"
          description="Most of what we know comes from screens, not merchants. Here is what that lets us claim, and what it doesn’t."
        >
          <div className="grid gap-4 md:grid-cols-3">
            {GAP_STATS.map((g) => (
              <div key={g.big} className="flex flex-col gap-2 rounded-lg border bg-card p-5">
                <p className="font-mono text-4xl font-medium tabular-nums">{g.big}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{g.text}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-3 rounded-lg bg-success p-5 text-success-foreground">
              <h3 className="eyebrow">What we can say</h3>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed">
                {CAN.map((c) => <li key={c}>✓ {c}</li>)}
              </ul>
            </div>
            <div className="flex flex-col gap-3 rounded-lg bg-(--background-danger) p-5 text-(--text-danger)">
              <h3 className="eyebrow">What we can’t say yet</h3>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed">
                {CANT.map((c) => <li key={c}>✕ {c}</li>)}
              </ul>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-lg font-semibold">Decisions that lean on thin evidence</h3>
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-muted text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">Decision</th>
                    <th className="px-4 py-3 font-medium">What it rests on</th>
                    <th className="px-4 py-3 font-medium">Confidence</th>
                  </tr>
                </thead>
                <tbody>
                  {THIN.map(([d, r, c]) => (
                    <tr key={d} className="border-t align-top">
                      <td className="px-4 py-3 font-medium">{d}</td>
                      <td className="px-4 py-3 text-muted-foreground">{r}</td>
                      <td className="px-4 py-3">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline gap-3">
              <h3 className="text-lg font-semibold">How we could close the gap</h3>
              <span className="rounded-full border bg-info px-2.5 py-0.5 text-xs font-medium text-info-foreground">Proposed, not scheduled</span>
            </div>
            <ol className="grid gap-4 md:grid-cols-2">
              {CLOSE.map((c, i) => (
                <li key={c.title} className="flex gap-4 rounded-lg border bg-card p-5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-info font-mono text-sm text-info-foreground">{i + 1}</span>
                  <div className="flex flex-col gap-1">
                    <h4 className="text-base font-semibold">{c.title}</h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section id="built" title="What we built" description="A five step flow in a clickable prototype. Each step is one screen you can try.">
          <ol className="flex flex-col gap-14">
            {FLOW.map((f) => (
              <li key={f.step} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-start">
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-sm text-muted-foreground">{f.step}</span>
                  <h3 className="text-xl font-semibold">{f.title}</h3>
                  <p className="text-base leading-relaxed text-muted-foreground">{f.body}</p>
                </div>
                <Shot shot={f.shot} />
              </li>
            ))}
          </ol>
          <div className="grid gap-4 sm:grid-cols-2">
            {COVERS.map(([t, b]) => (
              <article key={t} className="flex flex-col gap-2 rounded-lg border bg-card p-5">
                <h3 className="text-base font-semibold">{t}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{b}</p>
              </article>
            ))}
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {EXTRA_SHOTS.map((s) => (
              <Shot key={s.src} shot={s} />
            ))}
          </div>
        </Section>

        <Section id="decisions" title="Decisions we made" description="Each one traded something off. The reason and what we gave up sit next to it.">
          <ul className="flex flex-col gap-3">
            {DECISIONS.map((d) => (
              <li key={d.decision} className="grid overflow-hidden rounded-lg border bg-card md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)]">
                <div className={`flex flex-col gap-2 p-5 ${KIND_STYLE[d.kind]}`}>
                  <span className="eyebrow opacity-80">{d.emoji} {d.kind}</span>
                  <h3 className="text-base font-semibold">{d.decision}</h3>
                </div>
                <div className="flex flex-col gap-1 p-5">
                  <span className="eyebrow text-muted-foreground">Why</span>
                  <p className="text-sm leading-relaxed">{d.why}</p>
                </div>
                <div className="flex flex-col gap-1 border-t bg-muted p-5 md:border-l md:border-t-0">
                  <span className="eyebrow text-muted-foreground">What we gave up</span>
                  <p className="text-sm leading-relaxed text-muted-foreground">{d.gave}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2">
            <h3 className="eyebrow text-muted-foreground">Not in v1</h3>
            <p className="max-w-[68ch] text-base leading-relaxed">{NOT_DOING_TEXT}</p>
          </div>
        </Section>

        <Section id="open" title="Open questions and blockers" description="Ten questions are open. Q2 decides where the v1 line sits. Q1 and Q2 were reworded after we removed the zero-stock setting, and Q9 and Q10 came from the competitor review, so the Notion doc is behind. Open a question to read it.">
          <OpenQuestions />
        </Section>

        <Section id="edge-cases" title="Edge cases" description="What the prototype does today, and where it still needs a decision. A selection of the full list in the Notion doc.">
          <EdgeCases />
        </Section>

        <Section id="v2" title="Scoping v2" description="Candidates to pick from, not committed.">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="flex flex-col gap-3">
              <h3 className="eyebrow text-muted-foreground">Candidate scope</h3>
              <ul className="flex flex-col gap-2">
                {V2.map((v) => (
                  <li key={v} className="rounded-lg border bg-card px-4 py-3 text-sm">{v}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="eyebrow text-muted-foreground">Next steps</h3>
              <ol className="flex flex-col gap-2">
                {NEXT.map((n, i) => (
                  <li key={n} className="flex gap-4 rounded-lg border bg-card px-4 py-3 text-sm">
                    <span className="font-mono text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <span>{n}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Section>

        <Section id="links" title="Links and references" description="Where everything on this page comes from.">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {RESOURCES.map((r) => (
              <li key={r.href}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-full flex-col gap-1 rounded-lg border bg-card p-4 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 hover:border-foreground"
                >
                  <span className="text-base font-semibold">{r.emoji} {r.title} <span aria-hidden className="text-muted-foreground">↗</span></span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{r.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>
    </>
  );
}
