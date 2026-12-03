"use client";

import { useState } from "react";
import { EDGE } from "@/lib/content";

export function EdgeCases() {
  const [g, setG] = useState(0);
  const [onlyOpen, setOnlyOpen] = useState(false);
  const group = EDGE[g]!;
  const rows = group.rows.filter((r) => !onlyOpen || !r.decided);
  const total = EDGE.reduce((n, x) => n + x.rows.length, 0);
  const decided = EDGE.reduce((n, x) => n + x.rows.filter((r) => r.decided).length, 0);
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Edge case groups" className="flex flex-wrap gap-2">
          {EDGE.map((x, i) => (
            <button
              key={x.group}
              type="button"
              role="tab"
              aria-selected={g === i}
              onClick={() => setG(i)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 ${
                g === i ? "border-foreground bg-foreground text-background" : "bg-card hover:border-foreground"
              }`}
            >
              {x.emoji} {x.group} <span className="opacity-70">{x.rows.length}</span>
            </button>
          ))}
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input type="checkbox" checked={onlyOpen} onChange={(e) => setOnlyOpen(e.target.checked)} className="size-4 accent-current" />
          Only what needs a decision
        </label>
      </div>
      <p className="text-sm text-muted-foreground">
        {decided} of {total} cases are decided. The rest need a call before we build.
      </p>
      <ul role="tabpanel" className="grid gap-3 md:grid-cols-2">
        {rows.map((r) => (
          <li key={r.c} className="flex flex-col gap-3 rounded-lg border bg-card p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-semibold">{r.c}</h3>
              <span className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${r.decided ? "bg-success text-success-foreground" : "bg-warning text-warning-foreground"}`}>
                {r.decided ? "Decided" : "Needs a decision"}
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              <span className="eyebrow mr-2 text-muted-foreground">Today</span>
              <span className="text-muted-foreground">{r.p}</span>
            </p>
            {!r.decided && (
              <p className="rounded-md bg-muted p-3 text-sm leading-relaxed">
                <span className="eyebrow mr-2 text-muted-foreground">To decide</span>
                {r.d}
              </p>
            )}
          </li>
        ))}
        {rows.length === 0 && <li className="text-sm text-muted-foreground">Everything in this group is decided.</li>}
      </ul>
    </div>
  );
}
