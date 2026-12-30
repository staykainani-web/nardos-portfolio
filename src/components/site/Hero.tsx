import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, FileText, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { initials, profile } from "@/content/portfolio";

import { SocialLinks } from "./SocialLinks";

function ProfileFrame() {
  return (
    <div className="relative mx-auto w-full max-w-sm animate-rise [animation-delay:350ms]">
      <div
        aria-hidden="true"
        className="absolute -inset-10 rounded-full bg-primary/20 blur-3xl motion-safe:animate-float"
      />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-card shadow-card">
        {profile.image ? (
          <img
            src={profile.image}
            alt={`Portrait of ${profile.name}`}
            width={640}
            height={800}
            fetchPriority="high"
            className="size-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`Profile photo placeholder for ${profile.name}`}
            className="relative flex size-full flex-col items-center justify-center bg-linear-to-b from-accent/60 via-card to-card"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,color-mix(in_oklab,var(--primary)_28%,transparent),transparent_60%)]"
            />
            <span className="relative font-display text-8xl text-foreground italic sm:text-9xl">
              {initials(profile.name)}
            </span>
            <span className="relative mt-6 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              Profile photo
            </span>
          </div>
        )}
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-border bg-background/70 px-4 py-3 backdrop-blur-md">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{profile.name}</p>
            <p className="truncate font-mono text-[11px] text-muted-foreground">{profile.role}</p>
          </div>
          <span aria-hidden="true" className="relative flex size-2.5 shrink-0">
            <span className="absolute inline-flex size-full rounded-full bg-primary opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
          </span>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const [firstName, ...rest] = profile.name.split(" ");
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-aurora" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12 lg:px-8">
        <div>
          {profile.availability ? (
            <p className="inline-flex animate-rise items-center gap-2.5 rounded-full border border-border bg-secondary/50 px-4 py-1.5 font-mono text-xs text-muted-foreground">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
              {profile.availability}
            </p>
          ) : null}

          <h1
            id="hero-heading"
            className="mt-7 animate-rise text-5xl font-medium tracking-tight text-balance text-foreground [animation-delay:80ms] sm:text-6xl lg:text-7xl"
          >
            {firstName}{" "}
            <em className="text-gradient pr-2 font-display font-normal italic">{rest.join(" ")}</em>
          </h1>

          <p className="mt-5 animate-rise font-mono text-sm uppercase tracking-[0.2em] text-primary [animation-delay:160ms]">
            {profile.role} · {profile.tagline}
          </p>

          <p className="mt-6 max-w-xl animate-rise text-lg leading-relaxed text-pretty text-muted-foreground [animation-delay:240ms] sm:text-xl">
            {profile.intro}
          </p>

          <div className="mt-10 flex animate-rise flex-wrap items-center gap-3 [animation-delay:320ms]">
            <Button asChild variant="hero" size="xl">
              <Link to="/" hash="projects">
                View Projects
                <ArrowDown aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="quiet" size="xl">
              <Link to="/" hash="contact">
                Contact Me
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            {profile.resumeUrl ? (
              <Button asChild variant="ghost" size="xl" className="rounded-full">
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                  <FileText aria-hidden="true" />
                  Résumé
                </a>
              </Button>
            ) : null}
          </div>

          <div className="mt-12 flex animate-rise flex-wrap items-center gap-x-6 gap-y-4 [animation-delay:400ms]">
            <SocialLinks />
            <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <MapPin className="size-3.5 text-primary" aria-hidden="true" />
              {profile.location}
            </p>
          </div>
        </div>

        <ProfileFrame />
      </div>
    </section>
  );
}
