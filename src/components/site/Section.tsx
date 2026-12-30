import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

interface SectionProps {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  children: ReactNode;
  className?: string;
}

/** A page section with a numbered label, heading and consistent spacing. */
export function Section({ id, index, eyebrow, title, intro, children, className }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("py-24 sm:py-32", className)}>
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
            <span aria-hidden="true">{index}</span>
            <span aria-hidden="true" className="h-px w-8 bg-primary/50" />
            {eyebrow}
          </p>
          <h2
            id={headingId}
            className="mt-5 text-3xl font-medium tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl"
          >
            {title}
          </h2>
          {intro ? (
            <p className="mt-5 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              {intro}
            </p>
          ) : null}
        </Reveal>
        <div className="mt-14 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}

/** Rounded gradient accent for a word or two inside a heading. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="text-gradient font-display font-semibold not-italic">{children}</em>;
}
