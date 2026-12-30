import { about, sectionNumber } from "@/content/portfolio";

import { Reveal } from "./Reveal";
import { Accent, Section } from "./Section";

export function About() {
  return (
    <Section
      id="about"
      index={sectionNumber("about")}
      eyebrow="About me"
      title={
        <>
          A little about <Accent>who I am</Accent>
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20">
        <Reveal>
          <p className="text-2xl leading-snug tracking-tight text-balance text-foreground sm:text-3xl">
            {about.heading}
          </p>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <dl className="divide-y divide-border rounded-3xl border border-border bg-card/60 px-6 sm:px-8">
            {about.facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline justify-between gap-6 py-5">
                <dt className="shrink-0 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="min-w-0 text-right text-sm text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
