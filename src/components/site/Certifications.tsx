import { Award } from "lucide-react";

import type { Certification } from "@/content/portfolio";

import { Reveal } from "./Reveal";

export function Certifications({ items }: { items: Certification[] }) {
  if (items.length === 0) return null;
  return (
    <Reveal className="mt-16">
      <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Certifications</h3>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <li
            key={`${item.title}-${item.issuer}`}
            className="flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-5 transition-colors duration-500 hover:border-primary/40"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-secondary/60 text-primary">
              <Award className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-base font-medium text-foreground">{item.title}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{item.issuer}</p>
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
