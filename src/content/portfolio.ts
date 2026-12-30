/**
 * Everything the site shows lives in this file.
 * Edit the text, add or remove items, and every page updates.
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
  year?: string;
  featured: boolean;
}

export interface TimelineEntry {
  title: string;
  organisation: string;
  location?: string;
  period: string;
  summary?: string;
  highlights: string[];
  tags?: string[];
}

export interface Certification {
  title: string;
  issuer: string;
}

export const profile = {
  name: "Nardos Abebe",
  role: "Software Engineering Student",
  tagline: "Aspiring software developer",
  intro:
    "I'm a Software Engineering student with a strong interest in web development. I enjoy learning new things, especially AI, problem solving and building personalised websites.",
  /** Short label at the top of the home page. Set to "" to hide it. */
  availability: "Looking for an internship",
  location: "Debre Markos, Ethiopia",
  email: "staykainani@gmail.com",
  /** Path or URL of your photo, e.g. "/profile.jpg" placed in the public folder. null shows the placeholder frame. */
  image: null as string | null,
  /** Path to your CV in the public folder, e.g. "/cv.pdf". null hides the button. */
  resumeUrl: null as string | null,
};

// Add a LinkedIn link like this once you have the address:
// { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/your-username" },
export const socials: SocialLink[] = [
  { kind: "github", label: "GitHub", href: "https://github.com/staykainani-web" },
  { kind: "email", label: "Email", href: `mailto:${profile.email}` },
];

export const about = {
  heading: "A student who enjoys learning and building for the web.",
  paragraphs: [
    "I'm a Software Engineering student at Debre Markos University with a lot of interest in web development. I work with HTML, CSS and JavaScript, and I'm currently practising React and Node.js.",
    "I enjoy learning new things, especially about AI, problem solving and personalised websites.",
    "I'm looking for an internship opportunity where I can gain experience, learn from others and put my knowledge into practice.",
  ],
  facts: [
    { label: "Based in", value: profile.location },
    { label: "Studying", value: "Software Engineering" },
    { label: "Focus", value: "Web development" },
    { label: "Currently", value: "Practising React and Node.js" },
    { label: "Languages", value: "Amharic (native), English (intermediate)" },
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    description: "Building the pages people see and use.",
    skills: ["HTML", "CSS", "JavaScript", "React (practising)"],
  },
  {
    title: "Backend Development",
    description: "Server-side logic behind an application.",
    skills: ["PHP", "Java", "Node.js (practising)"],
  },
  {
    title: "Mobile Development",
    description: "Apps for Android devices.",
    skills: ["Kotlin", "Android Studio"],
  },
  {
    title: "Database Management",
    description: "Storing and organising application data.",
    skills: ["MySQL", "Supabase", "XAMPP"],
  },
  {
    title: "Development Tools",
    description: "What I use day to day.",
    skills: ["GitHub", "VS Code", "NetBeans", "Android Studio", "XAMPP"],
  },
];

// Add githubUrl and liveUrl to a project to show its buttons. Set featured: true to show it on the home page.
export const projects: Project[] = [
  {
    slug: "personal-planner",
    title: "Personal Planner",
    summary: "A web and mobile productivity app that keeps your day in one place.",
    description:
      "Keeps your calendar, reminders, to-do list, timer and bucket-list goals together. You sign in with your own account and everything is saved to a cloud database, so a task you add on your phone shows up on your laptop.",
    technologies: ["React", "Node.js", "Supabase"],
    featured: true,
  },
  {
    slug: "pharma-tracker",
    title: "Pharma Tracker",
    summary: "A web-based pharmacy management system for daily pharmacy work.",
    description:
      "Lets users add and manage medicines, monitor stock levels, record sales and track available products. It also provides low-stock alerts and sales reports to make pharmacy management easier, faster and more organised.",
    technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "XAMPP"],
    featured: true,
  },
  {
    slug: "midnight-space",
    title: "Midnight Space",
    summary:
      "A quiet corner of the internet for late-night songs, shows, thoughts and tracking coding milestones.",
    description:
      "Search for music based on your mood and add your own recommendations, keep a watchlist of anime or drama sorted into planned, watching and finished, and use the journaling area to write about your day, with a little game.",
    technologies: ["HTML", "CSS", "JavaScript"],
    featured: true,
  },
  {
    slug: "study-brew",
    title: "Study Brew",
    summary: "A website for a study café.",
    description:
      "Study Brew started with a simple problem: students need a place that is quiet enough to think and warm enough to want to be there. The site presents a café with a power outlet at every table, fast Wi-Fi and no rush.",
    technologies: ["HTML", "CSS", "JavaScript"],
    featured: false,
  },
];

// No internship yet: the section and its menu link stay hidden until an entry is added here.
// Example entry:
// {
//   title: "Role title",
//   organisation: "Company name",
//   location: "City, Country",
//   period: "Month Year – Month Year",
//   summary: "What the team works on.",
//   highlights: ["Something you built.", "Something you learned."],
//   tags: ["Technology"],
// },
export const experience: TimelineEntry[] = [];

export const education: TimelineEntry[] = [
  {
    title: "Bachelor's Degree in Software Engineering",
    organisation: "Debre Markos University",
    location: "Debre Markos, Ethiopia",
    period: "2024 – Present",
    highlights: [],
  },
];

export const certifications: Certification[] = [
  { title: "Artificial Intelligence Fundamentals", issuer: "Udacity" },
];

export const site = {
  title: `${profile.name} — ${profile.role}`,
  description: `Portfolio of ${profile.name}, a Software Engineering student and aspiring software developer: projects, skills, education and contact.`,
};

const allSections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof allSections)[number]["id"];

/** Sections shown in the menus: Experience appears only when it has entries. */
export const navSections = allSections.filter(
  (section) => section.id !== "experience" || experience.length > 0,
);

/** Two-digit number shown beside a section's label, e.g. "03". */
export function sectionNumber(id: SectionId): string {
  const position = navSections.findIndex((section) => section.id === id);
  return String(position + 1).padStart(2, "0");
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}
