import { sectionNumber, skillCategories } from "@/content/portfolio";

import { Reveal } from "./Reveal";
import { Accent, Section } from "./Section";
import { SpotlightCard } from "./SpotlightCard";
import { Tag } from "./Tag";

export function Skills() {
  return (
    <Section
      id="skills"
      index={sectionNumber("skills")}
      eyebrow="Technical skills"
      title={
        <>
          The tools I <Accent>work with</Accent>
        </>
      }
      intro="Technologies and practices I use to design, build and ship software."
      className="bg-surface"
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:[&>li]:col-span-2 lg:[&>li:nth-child(n+4)]:col-span-3">
        {skillCategories.map((category, index) => (
          <li key={category.title}>
            <Reveal delay={(index % 2) * 100} className="h-full">
              <SpotlightCard className="h-full p-7 sm:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-medium tracking-tight text-foreground">
                    {category.title}
                  </h3>
                  <span aria-hidden="true" className="font-mono text-xs text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => (
                    <li key={skill}>
                      <Tag className="transition-colors duration-300 hover:border-primary/50 hover:text-foreground">
                        {skill}
                      </Tag>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
