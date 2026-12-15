export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://shabirkhan.rabtx.dev";

export const links = {
  grid: "https://grid.rabtx.dev",
  github: "https://github.com/shabirkhan-dev",
  linkedin: "https://linkedin.com/in/shabirkhan23",
  email: "mailto:shabirkhan.dev@gmail.com",
  cv: "/shabir-khan-cv.pdf",
};

export const profile = {
  name: "Shabir Khan",
  role: "Senior Full-Stack Engineer",
  location: "Islamabad, Pakistan",
  availability: "Open to full-time and contract work",
  description:
    "Senior full-stack engineer in Islamabad with 8+ years building TypeScript web and mobile products end to end: React, Next.js, Node.js, NestJS and React Native.",
};

export type Highlight = {
  id: "grid" | "synone" | "studia" | "synapse" | "starter" | "school-os";
  name: string;
  label: string;
  year: string;
  isNew?: boolean;
  /** Product screenshot in public/projects, shown on the card and first in the dialog. */
  image: string;
  /** Further screens, shown below the first one in the dialog. */
  screens?: string[];
  about: string[];
  facts: [label: string, value: string][];
  github?: string;
  writeup?: { title: string; url: string };
  live?: string;
};

export const highlights: Highlight[] = [
  {
    id: "grid",
    name: "Grid",
    label: "Workspace for AI coding agents",
    year: "2026",
    isNew: true,
    image: "/projects/grid-board.webp",
    screens: [
      "/projects/grid-thread.webp",
      "/projects/grid-home.webp",
      "/projects/grid-pr.webp",
      "/projects/grid-ship.webp",
    ],
    about: [
      "I built Grid to keep a task, its code and the agent working on it in one place. You can start a task on your laptop and review the changes on your phone.",
      "A Rust runner works in the project folder and streams edits, commands and test results over WebSockets. The work keeps running when you close the browser.",
    ],
    facts: [
      ["Role", "Founder and lead engineer"],
      ["Stack", "SolidJS, Hono, PostgreSQL, Bun, Rust"],
      ["Status", "Public beta"],
      ["License", "MIT / Apache-2.0"],
    ],
    github: "https://github.com/Rabtx/grid",
    live: links.grid,
    writeup: {
      title: "How I built Grid with the agents it runs",
      url: "https://rabtx.dev/writing/building-grid-with-the-agents-it-runs",
    },
  },
  {
    id: "synone",
    name: "Synone",
    label: "Offline daily planner",
    year: "2026",
    isNew: true,
    image: "/projects/synone-today.webp",
    screens: ["/projects/synone-training.webp", "/projects/synone-insights.webp"],
    about: [
      "Synone brings workouts, meals, spending and routines onto one calendar. You can log a set at the gym even when the connection drops.",
      "I built Synone to save changes on the phone first and sync them in the background when the connection returns.",
    ],
    facts: [
      ["Role", "Author"],
      ["Stack", "Expo, Hono, Cloudflare Workers, PostgreSQL"],
      ["Status", "In development"],
      ["License", "MIT / Apache-2.0"],
    ],
    github: "https://github.com/shabirkhan-dev/personal-os",
    writeup: {
      title: "How Synone works offline",
      url: "https://rabtx.dev/writing/synone-a-life-app-that-works-offline",
    },
  },
  {
    id: "studia",
    name: "Studia",
    label: "Offline study planner",
    year: "2026",
    isNew: true,
    image: "/projects/studia-library.webp",
    screens: [
      "/projects/studia-schedule.webp",
      "/projects/studia-analytics.webp",
      "/projects/studia-focus.webp",
    ],
    about: [
      "Students can plan a week of reading, organize course materials and review them with spaced repetition, even without internet access.",
      "I built Studia as an installable web app. IndexedDB keeps study history on the device, so students can start without an account or a server.",
    ],
    facts: [
      ["Role", "Author"],
      ["Stack", "React, Vite, IndexedDB"],
      ["License", "MIT"],
    ],
    github: "https://github.com/shabirkhan-dev/studia",
    live: "https://studia.rabtx.dev",
  },
  {
    id: "synapse",
    name: "Synapse",
    label: "Document search with citations",
    year: "2026",
    isNew: true,
    image: "/projects/synapse-documents.webp",
    about: [
      "Synapse lets teams ask questions about their own documents and follow each citation back to the exact passage behind the answer.",
      "I split document processing into a background worker and built an inspector to compare keyword, vector and hybrid search results for the same question.",
    ],
    facts: [
      ["Role", "Author"],
      ["Stack", "Bun, Hono, Next.js, PostgreSQL, Turborepo"],
      ["Status", "In development"],
      ["License", "MIT / Apache-2.0"],
    ],
    github: "https://github.com/shabirkhan-dev/synapse",
  },
  {
    id: "starter",
    name: "Starter",
    label: "SaaS starter for web and mobile",
    year: "2025",
    image: "/projects/starter.webp",
    about: [
      "I built Starter so I could begin a new SaaS project without setting up the web app, mobile app, API and documentation from scratch each time.",
      "The apps share UI components, TypeScript settings and one CI pipeline in a Bun workspace managed with Turborepo.",
    ],
    facts: [
      ["Role", "Author"],
      ["Stack", "Next.js, Expo, NestJS, Bun, Turborepo"],
      ["License", "MIT / Apache-2.0"],
    ],
    github: "https://github.com/Rabtx/starter",
    live: "https://starter-two-henna.vercel.app",
  },
  {
    id: "school-os",
    name: "School OS",
    label: "Attendance and school management",
    year: "2025",
    image: "/projects/school-os.webp",
    screens: ["/projects/school-os-students.webp"],
    about: [
      "Teachers can record attendance and manage homework and assessments. Principals can see attendance across the school from one dashboard.",
      "I built one platform for multiple schools. Each school manages its own student, guardian and staff records.",
    ],
    facts: [
      ["Role", "Author"],
      ["Stack", "Next.js, Expo, NestJS, PostgreSQL"],
      ["Status", "In development"],
    ],
    github: "https://github.com/Rabtx/school-os",
  },
];

export type Job = {
  company: string;
  role: string;
  /** Shown next to the role when it is not a full-time job. */
  type?: "Contract" | "Part-time";
  summary: string;
  from: string;
  /** "Now" for a current role. */
  to: string;
};

/** Newest first, by start year. */
export const work: Job[] = [
  {
    company: "Nexora AI",
    role: "Senior Frontend Lead",
    type: "Contract",
    summary: "I lead frontend development for Auspira, a UK contract management platform. Shared components and feature modules cut duplicated code by more than 50%.",
    from: "2026",
    to: "Now",
  },
  {
    company: "RabtX",
    role: "Founder and Lead Engineer",
    summary: "I launched Grid in public beta and built its web app, API and Rust runner. I also manage deployments and releases.",
    from: "2025",
    to: "Now",
  },
  {
    company: "Kansai Group",
    role: "Frontend Engineer, Web and Mobile",
    type: "Part-time",
    summary: "I built web and mobile apps for an Osaka car exporter. Returning only the data each screen needed cut API response sizes by 50%.",
    from: "2024",
    to: "2026",
  },
  {
    company: "Excelorithm",
    role: "Lead Frontend Engineer",
    summary: "I led the frontend rebuild of BullseyeEngagement. Caching and smaller bundles helped key pages load 35% faster. Redesigning how the app fetched data reduced server load by 20%.",
    from: "2023",
    to: "2025",
  },
  {
    company: "Revoxai",
    role: "Senior Full-Stack Developer",
    summary: "I built the Next.js interface and Node.js APIs for an e-learning platform, connected its AI services and deployed it to production.",
    from: "2021",
    to: "2023",
  },
  {
    company: "Freelance",
    role: "Software Developer",
    summary: "I built web and mobile apps for clients on Fiverr and through direct contracts.",
    from: "2018",
    to: "2021",
  },
];

export type Skill = {
  name: string;
  /** Simple Icons slug, served from public/skills/{icon}.svg (CC0). */
  icon?: string;
  /** Brand colour shown on hover. Very dark brands fall back to the text colour. */
  hex?: string;
};

export const skills: { area: string; items: Skill[] }[] = [
  {
    area: "Frontend",
    items: [
      { name: "React 19", icon: "react", hex: "61DAFB" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "SolidJS", icon: "solid", hex: "4F88C6" },
      { name: "React Native & Expo", icon: "expo" },
      { name: "TanStack Query", icon: "reactquery", hex: "FF4154" },
      { name: "Zustand" },
      { name: "Tailwind CSS", icon: "tailwindcss", hex: "06B6D4" },
      { name: "Design systems", icon: "figma", hex: "F24E1E" },
    ],
  },
  {
    area: "Backend & data",
    items: [
      { name: "Node.js", icon: "nodedotjs", hex: "5FA04E" },
      { name: "NestJS", icon: "nestjs", hex: "E0234E" },
      { name: "Hono", icon: "hono", hex: "E36002" },
      { name: "Bun", icon: "bun", hex: "FBF0DF" },
      { name: "Rust", icon: "rust" },
      { name: "Go", icon: "go", hex: "00ADD8" },
      { name: "Express", icon: "express" },
      { name: "PostgreSQL", icon: "postgresql", hex: "4169E1" },
      { name: "Redis", icon: "redis", hex: "FF4438" },
      { name: "SQLite", icon: "sqlite", hex: "0F80CC" },
      { name: "Drizzle", icon: "drizzle", hex: "C5F74F" },
      { name: "Prisma", icon: "prisma" },
    ],
  },
  {
    area: "Delivery",
    items: [
      { name: "Docker", icon: "docker", hex: "2496ED" },
      { name: "GitHub Actions", icon: "githubactions", hex: "2088FF" },
      { name: "Azure Pipelines" },
      { name: "AWS" },
      { name: "Vitest", icon: "vitest", hex: "6E9F18" },
      { name: "Biome", icon: "biome", hex: "60A5FA" },
      { name: "Lefthook", icon: "lefthook", hex: "FF1E1E" },
    ],
  },
  {
    area: "AI",
    items: [
      { name: "LLM APIs", icon: "anthropic" },
      { name: "Claude Code", icon: "claude", hex: "D97757" },
      { name: "Codex" },
      { name: "ACP agents" },
      { name: "RAG" },
      { name: "Local models", icon: "ollama" },
    ],
  },
];
