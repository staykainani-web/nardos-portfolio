import { Github, Globe, Linkedin, Mail, type LucideIcon } from "lucide-react";

import { socials, type SocialKind } from "@/content/portfolio";
import { cn } from "@/lib/utils";

const icons: Record<SocialKind, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
  website: Globe,
};

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {socials.map((social) => {
        const Icon = icons[social.kind];
        const external = !social.href.startsWith("mailto:");
        return (
          <li key={social.kind}>
            <a
              href={social.href}
              aria-label={social.label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Icon className="size-4" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
