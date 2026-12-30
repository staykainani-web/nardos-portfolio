import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { Certifications } from "@/components/site/Certifications";
import { Contact } from "@/components/site/Contact";
import { Hero } from "@/components/site/Hero";
import { Projects } from "@/components/site/Projects";
import { Accent, Section } from "@/components/site/Section";
import { Skills } from "@/components/site/Skills";
import { Timeline } from "@/components/site/Timeline";
import {
  certifications,
  education,
  experience,
  profile,
  sectionNumber,
  site,
  socials,
} from "@/content/portfolio";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.intro,
  email: `mailto:${profile.email}`,
  sameAs: socials.filter((social) => social.kind !== "email").map((social) => social.href),
};

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: site.title },
      { name: "description", content: site.description },
      { property: "og:title", content: site.title },
      { property: "og:description", content: site.description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personJsonLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      {experience.length > 0 ? (
        <Section
          id="experience"
          index={sectionNumber("experience")}
          eyebrow="Internship experience"
          title={
            <>
              Where I have <Accent>worked</Accent>
            </>
          }
          className="bg-surface"
        >
          <Timeline entries={experience} />
        </Section>
      ) : null}
      <Section
        id="education"
        index={sectionNumber("education")}
        eyebrow="Education"
        title={
          <>
            What I am <Accent>studying</Accent>
          </>
        }
      >
        <Timeline entries={education} />
        <Certifications items={certifications} />
      </Section>
      <Contact />
    </>
  );
}
