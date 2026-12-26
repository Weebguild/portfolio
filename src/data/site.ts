export interface FeaturedApp {
  id: string;
  domain: string;
  title: string;
  role: string;
  stats: string[];
  description: string;
  href: string;
  accent: string;
  windowTheme: "atlas" | "signal";
  tagline: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  role: string;
  year: string;
  href: string;
  summary: string;
  palette: {
    bg: string;
    surface: string;
    ink: string;
    accent: string;
  };
  metric: string;
  visualType: "dashboard" | "editorial" | "terminal" | "canvas" | "utility" | "grid";
}

export const SITE = {
  brand: "monojit",
  fullName: "Monojit Lahiri",
  subtitle: "developer building web apps, clean interfaces, and side projects.",
  location: "india",
  year: "2026",
  email: "hello@monojitlahiri.dev", // Swap with your real email later
  socials: {
    github: {
      label: "github",
      href: "https://github.com/Weebguild",
    },
    linkedin: {
      label: "linkedin",
      href: "https://www.linkedin.com/in/monojit-lahiri-b98a6b339",
    },
    email: {
      label: "email",
      href: "mailto:hello@monojitlahiri.dev", // Swap with your real email later
    },
  },
  navLinks: [
    { label: "featured", href: "#featured" },
    { label: "projects", href: "#work" },
    { label: "about", href: "#about" },
    { label: "contact", href: "#contact" },
  ],
  hero: {
    headline: "hey, i'm monojit.",
    altGreetings: [
      "hey! i'm monojit",
      "click the grass to walk!",
      "scroll down for my work",
      "nice kicks, right?",
    ],
    primaryCta: { label: "see my work", href: "#work" },
    secondaryCta: { label: "say hi", href: "#contact" },
  },
  featuredApps: [
    {
      id: "flagship-one",
      domain: "atlas-notes.app",
      title: "flagship build 01",
      role: "full-stack",
      stats: ["next.js", "typescript"],
      description:
        "a keyboard-first notes app with fast local sync and a simple layout. real screenshots and link going here soon.",
      href: "#contact",
      accent: "#1b5e4b",
      windowTheme: "atlas",
      tagline: "notes & workspace",
    },
    {
      id: "flagship-two",
      domain: "signal-lab.dev",
      title: "flagship build 02",
      role: "engineering",
      stats: ["live metrics", "responsive"],
      description:
        "a compact monitoring dashboard built to track uptime and request logs cleanly. real project details coming soon.",
      href: "#contact",
      accent: "#e69f28",
      windowTheme: "signal",
      tagline: "status & logs",
    },
  ] as FeaturedApp[],
  projects: [
    {
      id: "proj-1",
      title: "orbit console",
      category: "web app",
      role: "dev",
      year: "2026",
      href: "#contact",
      summary: "control panel with simple charts and status checks",
      palette: { bg: "#eaf2fa", surface: "#ffffff", ink: "#141c24", accent: "#1b5e4b" },
      metric: "web app",
      visualType: "dashboard",
    },
    {
      id: "proj-2",
      title: "field journal",
      category: "editorial",
      role: "frontend",
      year: "2026",
      href: "#contact",
      summary: "reading-focused blog layout with clean typography",
      palette: { bg: "#f4eedc", surface: "#fbf7ec", ink: "#141c24", accent: "#e69f28" },
      metric: "frontend",
      visualType: "editorial",
    },
    {
      id: "proj-3",
      title: "shellsmith cli",
      category: "tool",
      role: "creator",
      year: "2025",
      href: "#contact",
      summary: "terminal helper for scaffolding starter projects fast",
      palette: { bg: "#141c24", surface: "#1f2a36", ink: "#fbf7ec", accent: "#e69f28" },
      metric: "cli",
      visualType: "terminal",
    },
    {
      id: "proj-4",
      title: "voxel garden",
      category: "experiment",
      role: "3d",
      year: "2025",
      href: "#contact",
      summary: "small three.js scene built to learn lighting and shaders",
      palette: { bg: "#e6f2ee", surface: "#f7fcfa", ink: "#10241e", accent: "#1b5e4b" },
      metric: "three.js",
      visualType: "canvas",
    },
    {
      id: "proj-5",
      title: "pulse queue",
      category: "full-stack",
      role: "backend",
      year: "2025",
      href: "#contact",
      summary: "background job tracker with retry logs",
      palette: { bg: "#f8ede4", surface: "#fff8f2", ink: "#241914", accent: "#c96a2b" },
      metric: "full-stack",
      visualType: "utility",
    },
    {
      id: "proj-6",
      title: "grid kit",
      category: "ui",
      role: "frontend",
      year: "2024",
      href: "#contact",
      summary: "small set of reusable buttons, inputs, and cards",
      palette: { bg: "#eceaf7", surface: "#f8f7fd", ink: "#1a1829", accent: "#5a4cb2" },
      metric: "ui kit",
      visualType: "grid",
    },
  ] as ProjectItem[],
  about: {
    heading: "a bit about me",
    paragraphs: [
      "i'm monojit lahiri. i like building things for the web that work well and don't feel generic.",
      "most of my time goes into full-stack web apps, frontend polish, and small experiments like the little guy walking around the meadow up top.",
      "still filling this site in with my latest repos and projects. reach out anytime if you want to build something together.",
    ],
    nowItems: [
      "building out my portfolio with real projects and demos",
      "working mostly with next.js, typescript, and three.js",
      "open to internships, collabs, and interesting side projects",
    ],
    tools: [
      "next.js",
      "react",
      "typescript",
      "tailwind css",
      "three.js",
      "gsap",
      "lenis",
      "node.js",
      "python",
      "git",
      "figma",
      "sql",
    ],
  },
  footer: {
    headingPrefix: "got an idea?",
    headingHighlight: "say hi.",
    cardIntro:
      "down to chat about projects, collabs, or tech in general. send me an email or hit me up on github or linkedin.",
    madeBy: "monojit lahiri",
  },
} as const;
