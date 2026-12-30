import type { TimelineEntry } from "@/content/portfolio";

import { Reveal } from "./Reveal";
import { Tag } from "./Tag";

/** Vertical list of dated entries, used for experience and education. */
export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative space-y-12 border-l border-border pl-8 sm:pl-10">
      {entries.map((entry) => (
        <li key={`${entry.title}-${entry.organisation}`} className="relative">
          <span
            aria-hidden="true"
            className="absolute top-2 -left-8 size-2.5 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background sm:-left-10"
          />
          <Reveal>
            <div className="grid gap-4 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-primary">
                  {entry.period}
                </p>
                {entry.location ? (
                  <p className="mt-2 text-sm text-muted-foreground">{entry.location}</p>
                ) : null}
              </div>
              <div>
                <h3 className="text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                  {entry.title}
                </h3>
                <p className="mt-1 text-base text-muted-foreground">{entry.organisation}</p>
                {entry.summary ? (
                  <p className="mt-5 leading-relaxed text-pretty text-muted-foreground">
                    {entry.summary}
                  </p>
                ) : null}
                {entry.highlights.length > 0 ? (
                  <ul className="mt-5 space-y-3">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-foreground/90">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-px w-4 shrink-0 bg-primary/60"
                        />
                        <span className="min-w-0">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {entry.tags && entry.tags.length > 0 ? (
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                    {entry.tags.map((tag) => (
                      <li key={tag}>
                        <Tag>{tag}</Tag>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
