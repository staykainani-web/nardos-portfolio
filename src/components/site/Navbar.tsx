import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { navSections, profile } from "@/content/portfolio";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const sectionIds = navSections.map((section) => section.id);

export function Logo() {
  return (
    <Link
      to="/"
      aria-label={`${profile.name}, home`}
      className="group flex min-w-0 items-center gap-3 rounded-full focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
    >
      <img
        src="/favicon.svg"
        alt=""
        width={32}
        height={32}
        className="size-8 shrink-0 rounded-lg transition-transform duration-500 group-hover:rotate-6"
      />
      <span className="truncate text-sm font-medium tracking-tight text-foreground">
        {profile.name}
      </span>
    </Link>
  );
}

export function Navbar() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const active = useActiveSection(sectionIds, onHome);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (id: string) =>
    onHome ? active === id : id === "projects" && pathname.startsWith("/projects");

  return (
    <header
      data-ready={ready}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
        scrolled || open
          ? "border-border bg-background/75 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-6 lg:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navSections.map((section) => (
              <li key={section.id}>
                <Link
                  to="/"
                  hash={section.id}
                  aria-current={isActive(section.id) ? "true" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm transition-colors duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                    isActive(section.id)
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {section.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-3.5 -bottom-px h-px origin-left bg-primary transition-transform duration-500",
                      isActive(section.id) ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary/50 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring md:hidden"
        >
          {open ? (
            <X className="size-4" aria-hidden="true" />
          ) : (
            <Menu className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-border px-6 pb-6 md:hidden"
      >
        <ul className="flex flex-col py-2">
          {navSections.map((section, index) => (
            <li key={section.id}>
              <Link
                to="/"
                hash={section.id}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-border/60 py-4 text-lg text-foreground transition-colors hover:text-primary focus-visible:outline-hidden focus-visible:text-primary"
              >
                <span aria-hidden="true" className="font-mono text-xs text-primary">
                  0{index + 1}
                </span>
                {section.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
