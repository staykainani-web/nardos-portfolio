import { ArrowUpRight, Mail, MapPin } from "lucide-react";

import { profile, sectionNumber } from "@/content/portfolio";

import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { Accent, Section } from "./Section";
import { SocialLinks } from "./SocialLinks";

export function Contact() {
  return (
    <Section
      id="contact"
      index={sectionNumber("contact")}
      eyebrow="Contact"
      title={
        <>
          Let's <Accent>get in touch</Accent>
        </>
      }
      intro="Have an opportunity, a question or just want to say hello? Send me a message."
      className="bg-surface"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
        <Reveal>
          <ul className="space-y-6">
            <li>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Email
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="group mt-2 inline-flex max-w-full items-center gap-2 text-lg text-foreground transition-colors hover:text-primary focus-visible:outline-hidden focus-visible:text-primary"
              >
                <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0 break-all">{profile.email}</span>
                <ArrowUpRight
                  className="size-4 shrink-0 opacity-0 transition-all duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </a>
            </li>
            <li>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Location
              </p>
              <p className="mt-2 flex items-center gap-2 text-lg text-foreground">
                <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
                {profile.location}
              </p>
            </li>
            <li>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Elsewhere
              </p>
              <SocialLinks className="mt-3" />
            </li>
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
