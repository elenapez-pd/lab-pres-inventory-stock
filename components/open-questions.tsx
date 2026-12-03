"use client";

import { useState } from "react";
import { QUESTIONS } from "@/lib/content";

const WHO = ["All", "Product", "Design", "Engineering", "Data"] as const;

export function OpenQuestions() {
  const [who, setWho] = useState<(typeof WHO)[number]>("All");
  const [open, setOpen] = useState<string | null>("Q2");
  const list = QUESTIONS.filter((q) => who === "All" || q.who.includes(who));
  return (
    <div className="flex flex-col gap-6">
      <div role="group" aria-label="Filter by who decides" className="flex flex-wrap items-center gap-2">
        <span className="eyebrow mr-1 text-muted-foreground">Who decides</span>
        {WHO.map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => setWho(w)}
            aria-pressed={who === w}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 ${
              who === w ? "border-foreground bg-foreground text-background" : "bg-card hover:border-foreground"
            }`}
          >
            {w}
          </button>
        ))}
      </div>
      <ul className="grid items-start gap-4 md:grid-cols-2">
        {list.map((q) => {
          const isOpen = open === q.id;
          return (
            <li key={q.id} className={`rounded-lg border ${q.blocks ? "bg-(--background-danger)" : "bg-card"}`}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : q.id)}
                aria-expanded={isOpen}
                className="flex w-full flex-col gap-3 p-5 text-left motion-safe:transition-colors hover:bg-muted/50"
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-mono text-sm text-muted-foreground">{q.id}</span>
                  <span className="flex items-center gap-2">
                    {q.blocks && <span className="rounded-full bg-(--background-danger) px-2.5 py-0.5 text-xs font-medium text-(--text-danger) ring-1 ring-(--border-danger)">Blocks v1</span>}
                    {q.changed && <span className="rounded-full bg-info px-2.5 py-0.5 text-xs font-medium text-info-foreground">Reworded</span>}
                    {q.source && <span className="rounded-full bg-success px-2.5 py-0.5 text-xs font-medium text-success-foreground">New</span>}
                    <span aria-hidden className={`text-muted-foreground motion-safe:transition-transform ${isOpen ? "rotate-180" : ""}`}>▾</span>
                  </span>
                </span>
                <span className="text-base font-semibold">{q.q}</span>
                <span className="flex flex-wrap gap-1.5">
                  {q.who.map((w) => (
                    <span key={w} className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">{w}</span>
                  ))}
                </span>
              </button>
              {isOpen && (
                <div className="border-t px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                  <p>{q.detail}</p>
                  {q.source && <p className="mt-2 text-xs">From the {q.source.toLowerCase()}. Not in the Notion doc yet.</p>}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
