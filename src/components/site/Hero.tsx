import type { CSSProperties } from "react";

import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, FileText, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { profile } from "@/content/portfolio";
import { cn } from "@/lib/utils";

import { SocialLinks } from "./SocialLinks";

function ProfileFrame({ image }: { image: string }) {
  return (
    <div className="relative mx-auto w-full max-w-sm animate-rise [animation-delay:350ms]">
      <div
        aria-hidden="true"
        className="absolute -inset-10 rounded-full bg-primary/20 blur-3xl motion-safe:animate-float"
      />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-card shadow-card">
        <img
          src={image}
          alt={`Portrait of ${profile.name}`}
          width={640}
          height={800}
          fetchPriority="high"
          className="size-full object-cover"
        />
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

const bubbles = [
  { size: "size-56", position: "top-6 left-[18%]", tint: "var(--primary)", delay: "0s" },
  { size: "size-32", position: "top-0 right-2", tint: "var(--primary-glow)", delay: "-3s" },
  { size: "size-40", position: "bottom-4 right-[10%]", tint: "var(--primary)", delay: "-5s" },
  { size: "size-20", position: "bottom-16 left-4", tint: "var(--sun)", delay: "-2s" },
  { size: "size-12", position: "top-40 left-0", tint: "var(--primary-glow)", delay: "-6s" },
  { size: "size-14", position: "top-[46%] right-0", tint: "var(--sun)", delay: "-4s" },
  { size: "size-8", position: "bottom-0 left-[42%]", tint: "var(--primary)", delay: "-1s" },
] as const;

/** Decorative floating bubbles with a little sun, shown when there is no photo. */
function Bubbles() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto hidden aspect-square w-full max-w-md animate-rise [animation-delay:350ms] lg:block"
    >
      <div className="absolute top-[22%] right-[22%] size-36 rounded-full bg-sun shadow-[0_0_80px_20px_color-mix(in_oklab,var(--sun)_70%,transparent)]" />
      {bubbles.map((bubble) => (
        <span
          key={bubble.position}
          className={cn("bubble motion-safe:animate-float", bubble.size, bubble.position)}
          style={{ "--bubble": bubble.tint, animationDelay: bubble.delay } as CSSProperties}
        />
      ))}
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
      <div aria-hidden="true" className="absolute inset-0 -z-10 lg:hidden">
        <span className="bubble top-24 -right-8 size-28 opacity-80 motion-safe:animate-float" />
        <span
          className="bubble right-10 bottom-6 size-14 motion-safe:animate-float"
          style={{ "--bubble": "var(--sun)", animationDelay: "-3s" } as CSSProperties}
        />
        <span
          className="bubble bottom-20 -left-6 size-20 opacity-70 motion-safe:animate-float"
          style={{ "--bubble": "var(--primary-glow)", animationDelay: "-5s" } as CSSProperties}
        />
      </div>

      <div
        className={cn(
          "mx-auto grid w-full max-w-6xl items-center gap-16 px-6 lg:gap-12 lg:px-8",
          "lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]",
        )}
      >
        <div>
          {profile.availability ? (
            <p className="inline-flex animate-rise items-center gap-2.5 rounded-full border border-border bg-secondary/50 px-4 py-1.5 font-mono text-xs text-muted-foreground">
              <span aria-hidden="true" className="size-2 rounded-full bg-sun ring-2 ring-sun/40" />
              {profile.availability}
            </p>
          ) : null}

          <h1
            id="hero-heading"
            className="mt-7 animate-rise text-5xl font-medium tracking-tight text-balance text-foreground [animation-delay:80ms] sm:text-6xl lg:text-7xl"
          >
            {firstName}{" "}
            <em className="text-gradient font-display font-semibold not-italic">{rest.join(" ")}</em>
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

        {profile.image ? <ProfileFrame image={profile.image} /> : <Bubbles />}
      </div>
    </section>
  );
}
