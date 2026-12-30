import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { z } from "zod";

import { ProjectCard } from "@/components/site/ProjectCard";
import { Accent } from "@/components/site/Section";
import { profile, projects } from "@/content/portfolio";
import { cn } from "@/lib/utils";

const title = `Projects — ${profile.name}`;
const description = `All projects by ${profile.name}: what each one does, the technologies used, source code and live demos.`;

const technologies = Array.from(
  new Set(projects.flatMap((project) => project.technologies)),
).sort((a, b) => a.localeCompare(b));

export const Route = createFileRoute("/projects")({
  validateSearch: z.object({ tech: z.string().optional() }),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

const chipClass =
  "rounded-full border px-4 py-1.5 font-mono text-xs transition-colors duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

function ProjectsPage() {
  const { tech } = Route.useSearch();
  const selected = tech && technologies.includes(tech) ? tech : undefined;
  const visible = selected
    ? projects.filter((project) => project.technologies.includes(selected))
    : projects;

  const chip = (active: boolean) =>
    cn(
      chipClass,
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
    );

  return (
    <div className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-aurora" />
      <div className="mx-auto w-full max-w-6xl px-6 pt-32 pb-24 sm:pt-40 sm:pb-32 lg:px-8">
        <Link
          to="/"
          hash="projects"
          className="group inline-flex animate-rise items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary focus-visible:outline-hidden focus-visible:text-primary"
        >
          <ArrowLeft
            className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1"
            aria-hidden="true"
          />
          Back to home
        </Link>

        <h1 className="mt-8 animate-rise text-4xl font-medium tracking-tight text-balance text-foreground [animation-delay:80ms] sm:text-6xl">
          All <Accent>projects</Accent>
        </h1>
        <p className="mt-5 max-w-2xl animate-rise text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">
          Everything I have built so far. Filter by technology to find something specific.
        </p>

        <nav aria-label="Filter projects by technology" className="mt-10 animate-rise [animation-delay:240ms]">
          <ul className="flex flex-wrap gap-2">
            <li>
              <Link to="/projects" aria-current={selected ? undefined : "true"} className={chip(!selected)}>
                All
              </Link>
            </li>
            {technologies.map((technology) => (
              <li key={technology}>
                <Link
                  to="/projects"
                  search={{ tech: technology }}
                  aria-current={selected === technology ? "true" : undefined}
                  className={chip(selected === technology)}
                >
                  {technology}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p role="status" className="mt-8 font-mono text-xs text-muted-foreground">
          Showing {visible.length} of {projects.length} projects
        </p>

        <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, index) => (
            <li key={project.slug}>
              <ProjectCard project={project} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
