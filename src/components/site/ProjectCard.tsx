import { ArrowUpRight, Github } from "lucide-react";

import type { Project } from "@/content/portfolio";

import { SpotlightCard } from "./SpotlightCard";
import { Tag } from "./Tag";

const linkClass =
  "group/link inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-foreground transition-all duration-300 hover:border-primary/60 hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <SpotlightCard className="h-full">
      <article className="flex h-full flex-col p-7 sm:p-8">
        <div className="flex items-center justify-between gap-4 font-mono text-xs text-muted-foreground">
          <span className="text-primary">{String(index + 1).padStart(2, "0")}</span>
          {project.year ? <span>{project.year}</span> : null}
        </div>

        <h3 className="mt-8 text-2xl font-medium tracking-tight text-foreground">
          {project.title}
        </h3>
        <p className="mt-3 text-base text-foreground/90">{project.summary}</p>
        <p className="mt-3 text-sm leading-relaxed text-pretty text-muted-foreground">
          {project.description}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.technologies.map((technology) => (
            <li key={technology}>
              <Tag>{technology}</Tag>
            </li>
          ))}
        </ul>

        {project.githubUrl || project.liveUrl ? (
          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code on GitHub`}
                className={linkClass}
              >
                <Github className="size-4" aria-hidden="true" />
                GitHub
              </a>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className={linkClass}
              >
                Live demo
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ) : null}
          </div>
        ) : null}
      </article>
    </SpotlightCard>
  );
}
