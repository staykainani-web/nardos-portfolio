import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { projects, sectionNumber } from "@/content/portfolio";

import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { Accent, Section } from "./Section";

export function Projects() {
  const featured = projects.filter((project) => project.featured);
  return (
    <Section
      id="projects"
      index={sectionNumber("projects")}
      eyebrow="Featured projects"
      title={
        <>
          Things I have <Accent>built</Accent>
        </>
      }
      intro="A selection of projects, with the code and a live demo where one exists."
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((project, index) => (
          <li key={project.slug}>
            <Reveal delay={(index % 3) * 100} className="h-full">
              <ProjectCard project={project} index={index} />
            </Reveal>
          </li>
        ))}
      </ul>

      {projects.length > featured.length ? (
        <Reveal className="mt-10 flex justify-center">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-foreground transition-all duration-300 hover:border-primary/60 hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            View all {projects.length} projects
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      ) : null}
    </Section>
  );
}
