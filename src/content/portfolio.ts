/**
 * Everything the site shows lives in this file.
 * Edit the text, add or remove items, and every page updates.
 * Items marked PLACEHOLDER are sample text: replace them with real details.
 */

export type SocialKind = "github" | "linkedin" | "email" | "website";

export interface SocialLink {
  kind: SocialKind;
  label: string;
  href: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  technologies: string[];
  /** Leave out a link to hide its button. */
  githubUrl?: string;
  liveUrl?: string;
  year: string;
  featured: boolean;
}

export interface TimelineEntry {
  title: string;
  organisation: string;
  location?: string;
  period: string;
  summary: string;
  highlights: string[];
  tags?: string[];
}

export const profile = {
  name: "Nardos Abebe",
  role: "Software Engineering Student",
  tagline: "Aspiring software developer",
  intro:
    "I'm a Software Engineering student and aspiring software developer who enjoys turning ideas into clean, reliable software.",
  // PLACEHOLDER: remove this line or change it to reflect your availability.
  availability: "Open to opportunities",
  // PLACEHOLDER: city and country.
  location: "Your city, Country",
  email: "staykainani@gmail.com",
  /** Path or URL of your photo, e.g. "/profile.jpg" placed in the public folder. null shows the placeholder frame. */
  image: null as string | null,
  // PLACEHOLDER: path to your CV in the public folder, e.g. "/cv.pdf". null hides the button.
  resumeUrl: null as string | null,
};

// Add a LinkedIn link like this once you have the address:
// { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/your-username" },
export const socials: SocialLink[] = [
  { kind: "github", label: "GitHub", href: "https://github.com/staykainani-web" },
  { kind: "email", label: "Email", href: `mailto:${profile.email}` },
];

// PLACEHOLDER: write your own story here, one paragraph per item.
export const about = {
  heading: "A student who likes building things that work well.",
  paragraphs: [
    "I'm currently studying Software Engineering and working towards a career as a software developer.",
    "Use this space to tell your story: what drew you to software, the kind of problems you enjoy solving, and what you are learning right now.",
    "Finish with what you are looking for next, such as an internship, a graduate role or collaborators for a project.",
  ],
  // PLACEHOLDER: short facts shown beside the text.
  facts: [
    { label: "Based in", value: profile.location },
    { label: "Studying", value: "Software Engineering" },
    { label: "Focus", value: "Your main area of interest" },
    { label: "Currently", value: "What you are working on" },
  ],
};

// PLACEHOLDER: sample skills. Keep only what you actually use.
export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    description: "The languages I write most often.",
    skills: ["Language one", "Language two", "Language three", "Language four"],
  },
  {
    title: "Frontend",
    description: "Building interfaces people use.",
    skills: ["Framework", "Styling tool", "UI library", "Accessibility"],
  },
  {
    title: "Backend & Data",
    description: "Servers, APIs and databases.",
    skills: ["Runtime or framework", "Database", "REST APIs", "Authentication"],
  },
  {
    title: "Tools & Practices",
    description: "How I work day to day.",
    skills: ["Git & GitHub", "Testing", "Agile teamwork", "Your editor"],
  },
];

// PLACEHOLDER: replace each entry with a real project. Set featured: true to show it on the home page.
export const projects: Project[] = [
  {
    slug: "project-one",
    title: "Project Title One",
    summary: "One sentence that says what this project is and who it is for.",
    description:
      "Describe the problem this project solves, what you built and the part you played. Mention a decision you are proud of or something you learned.",
    technologies: ["Technology A", "Technology B", "Technology C"],
    githubUrl: "https://github.com/staykainani-web/project-one",
    liveUrl: "https://example.com",
    year: "Year",
    featured: true,
  },
  {
    slug: "project-two",
    title: "Project Title Two",
    summary: "One sentence that says what this project is and who it is for.",
    description:
      "Describe the problem this project solves, what you built and the part you played. Mention a decision you are proud of or something you learned.",
    technologies: ["Technology A", "Technology D"],
    githubUrl: "https://github.com/staykainani-web/project-two",
    liveUrl: "https://example.com",
    year: "Year",
    featured: true,
  },
  {
    slug: "project-three",
    title: "Project Title Three",
    summary: "One sentence that says what this project is and who it is for.",
    description:
      "Describe the problem this project solves, what you built and the part you played. Mention a decision you are proud of or something you learned.",
    technologies: ["Technology B", "Technology E", "Technology F"],
    githubUrl: "https://github.com/staykainani-web/project-three",
    year: "Year",
    featured: true,
  },
  {
    slug: "project-four",
    title: "Project Title Four",
    summary: "A smaller project, coursework or experiment worth showing.",
    description:
      "Describe what you set out to learn with this project and what came out of it.",
    technologies: ["Technology C", "Technology D"],
    githubUrl: "https://github.com/staykainani-web/project-four",
    year: "Year",
    featured: false,
  },
];

// PLACEHOLDER: replace with your real internship(s), or empty the list to hide the section.
export const experience: TimelineEntry[] = [
  {
    title: "Internship Role Title",
    organisation: "Company Name",
    location: "City, Country",
    period: "Month Year – Month Year",
    summary: "One or two sentences on the team you joined and what it works on.",
    highlights: [
      "Describe something you built or contributed to.",
      "Describe a problem you helped solve and how.",
      "Describe what you learned or a tool you picked up.",
    ],
    tags: ["Technology A", "Technology B"],
  },
];

// PLACEHOLDER: replace with your real education.
export const education: TimelineEntry[] = [
  {
    title: "Degree in Software Engineering",
    organisation: "University Name",
    location: "City, Country",
    period: "Start year – Expected graduation year",
    summary: "A sentence about your programme and the areas you are focusing on.",
    highlights: [
      "Relevant coursework: Course one, Course two, Course three.",
      "A club, society or activity you take part in.",
    ],
  },
];

export const site = {
  title: `${profile.name} — ${profile.role}`,
  description: `Portfolio of ${profile.name}, a Software Engineering student and aspiring software developer: projects, skills, experience and contact.`,
};

export const navSections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navSections)[number]["id"];

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}
