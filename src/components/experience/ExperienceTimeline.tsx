"use client";

import { useState } from "react";
import { experienceEntries } from "@/lib/experience";

export function ExperienceTimeline() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section id="experience" className="border-b-2 border-border-sharp">
      <div className="mx-auto max-w-6xl px-6 py-20 leading-comfortable md:py-24">
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-accent">
            Career Path
          </p>
          <h2 className="mt-3 text-3xl font-black uppercase tracking-tight text-foreground md:text-4xl">
            Professional Experience
          </h2>
          <p className="mt-4 text-muted">
            A progression through enterprise AI engineering — from ML foundations
            to production multi-agent systems and RAG pipelines.
          </p>
        </div>

        <ol className="relative space-y-0">
          <div
            className="absolute bottom-4 left-[11px] top-4 w-0.5 bg-border-sharp md:left-[15px]"
            aria-hidden="true"
          />

          {experienceEntries.map((entry, index) => {
            const isFirst = index === 0;
            const isActive =
              activeId === entry.id || (activeId === null && isFirst);

            return (
              <li
                key={entry.id}
                className="relative pl-10 md:pl-12"
                onMouseEnter={() => setActiveId(entry.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(entry.id)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                    setActiveId(null);
                  }
                }}
              >
                <div
                  className={`absolute left-0 top-6 z-10 h-6 w-6 border-2 transition-colors md:h-8 md:w-8 ${
                    isActive || isFirst
                      ? "border-accent bg-accent"
                      : "border-border-sharp bg-background"
                  }`}
                  aria-hidden="true"
                />

                <article
                  tabIndex={0}
                  className={`mb-6 border-2 bg-surface-elevated p-6 transition-all duration-300 md:p-8 ${
                    isActive
                      ? "border-accent shadow-[4px_4px_0_0_var(--accent)]"
                      : "border-border-sharp hover:border-accent/60"
                  }`}
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-bold uppercase tracking-wide text-foreground md:text-xl">
                        {entry.company}
                      </h3>
                      <p className="mt-1 font-mono text-sm text-accent">
                        {entry.role}
                      </p>
                    </div>
                    <time className="shrink-0 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                      {entry.period}
                    </time>
                  </div>

                  <ul
                    className={`mt-4 space-y-3 overflow-hidden transition-all duration-300 ease-out ${
                      isActive
                        ? "max-h-[32rem] opacity-100"
                        : "max-h-0 opacity-0 max-md:max-h-none max-md:opacity-100"
                    }`}
                  >
                    {entry.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className={`flex gap-3 text-sm text-muted transition-all duration-300 ${
                          isActive
                            ? "translate-y-0 opacity-100"
                            : "translate-y-1 opacity-0 max-md:translate-y-0 max-md:opacity-100"
                        }`}
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <p
                    className={`mt-4 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-opacity duration-300 md:block ${
                      isActive ? "opacity-0" : "opacity-100"
                    } max-md:hidden`}
                  >
                    Hover to expand
                  </p>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
