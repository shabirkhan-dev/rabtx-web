export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://shabirkhan.rabtx.dev";

export const links = {
  rabtx: "https://rabtx.dev",
  grid: "https://grid.rabtx.dev",
  github: "https://github.com/shabirkhan-dev",
  linkedin: "https://linkedin.com/in/shabirkhan23",
  email: "mailto:shabirkhan.dev@gmail.com",
  cv: "/shabir-khan-cv.pdf",
  frontendCv: "/shabir-khan-frontend-cv.pdf",
  markhor: "https://shabirkhan-dev.github.io/markhor-campaign/",
};

const city = "Gilgit";

export const profile = {
  name: "Shabir Khan",
  role: "Senior Full-Stack Engineer",
  city,
  location: `${city}, Pakistan`,
  availability: "Open to full-time and contract work",
  introduction:
    `Hi, I’m Shabir Khan, a senior full-stack engineer in ${city}, Pakistan. I’ve spent over eight years building SaaS platforms, mobile apps and developer tools. At Nexora, I led a team of five frontend engineers. At Excelorithm, my team rebuilt BullseyeEngagement, an HR platform used by PepsiCo, Intel and Emory University, making key pages load 35 percent faster. I founded RabtX, where I’m building Grid, an AI workspace for software teams, and Rahl, a B2B SaaS platform for schools. I’m based in Pakistan, UTC plus five, and open to full-time and contract work, remotely or with relocation.`,
  description:
    `Senior full-stack engineer and founder of RabtX in ${city}, Pakistan. Building Grid and Rahl with 8+ years of experience across web, mobile, backend systems and AI agents.`,
};

export type Highlight = {
  id: "grid" | "synone" | "studia" | "synapse" | "starter" | "school-os";
  name: string;
  label: string;
  preview: string;
  year: string;
  isNew?: boolean;
  /** Product screenshot in public/projects, shown on the card and first in the dialog. */
  image: string;
  /** Further screens, shown below the first one in the dialog. */
  screens?: string[];
  about: string[];
  facts: [label: string, value: string][];
  github?: string;
  /** Historical public source for a private flagship, not its current code. */
  archiveSource?: string;
  writeup?: { title: string; url: string };
  live?: string;
};

export const highlights: Highlight[] = [
  {
    id: "grid",
    name: "Grid",
    label: "AI workspace and software factory",
    preview: "A model-agnostic workspace where AI teammates plan, build, review and operate software together.",
    year: "2026",
    isNew: true,
    image: "/projects/grid-v2-chat.webp",
    screens: [
      "/projects/grid-v2-issues.webp",
      "/projects/grid-v2-autopilot.webp",
      "/projects/grid-v2-team.webp",
      "/projects/grid-v2-review.webp",
      "/projects/grid-v2-pulse.webp",
    ],
    about: [
      "Grid is a model-agnostic workspace for software teams. AI teammates work in shared projects with issues, conversational workbenches, documents, rooms and pull request reviews. Users can bring their own supported AI subscriptions.",
      "I built Grid to coordinate an end-to-end software workflow: assign a task, agree on a plan, execute work with agents, run checks and review results. The runner stays with the project and streams activity; the web and mobile clients keep the work accessible.",
      "The original public beta launched in 18 days, as documented in the engineering write-up. The current Grid is in private alpha; its rebuilt interface, agent orchestration and permission controls are the focus of this showcase.",
    ],
    facts: [
      ["Role", "RabtX founder and lead engineer · Jul 2025–present"],
      ["Stack", "Next.js, Capacitor, Hono, Drizzle, PostgreSQL, Bun / TypeScript"],
      ["Status", "Private alpha"],
      ["Source", "Available for evaluation on request"],
    ],
    archiveSource: "https://github.com/shabirkhan-dev/grid-v1",
    live: links.grid,
    writeup: {
      title: "How I built Grid with the agents it runs",
      url: "/writing/building-grid-with-the-agents-it-runs",
    },
  },
  {
    id: "school-os",
    name: "Rahl",
    label: "B2B SaaS for schools",
    preview: "A connected education platform that helps schools manage daily operations, teaching and student progress.",
    year: "2025",
    image: "/projects/school-os.webp",
    screens: ["/projects/school-os-students.webp"],
    about: [
      "Rahl is a private B2B SaaS product for schools, designed to strengthen the relationship between schools, teachers and families rather than become another administrative ERP.",
      "Today, the product brings school administration, attendance, class schedules, homework, assessments and student records together. Dedicated teacher, parent and student mobile experiences are in development; the preview shows the administration interface.",
      "The longer-term vision extends beyond operations: live online courses, school supplies and learning resources, and student portfolios that help young people demonstrate their work and discover opportunities. These are planned capabilities, not shipped features.",
    ],
    facts: [
      ["Role", "RabtX founder and lead engineer · Jul 2025–present"],
      ["Stack", "Next.js, Expo, NestJS, PostgreSQL"],
      ["Status", "Private · In development"],
      ["Market", "Schools and education organisations"],
      ["Source", "Private"],
    ],
  },
  {
    id: "synone",
    name: "Synone",
    label: "Offline daily planner",
    preview: "Plan meals, workouts and spending on one calendar, even offline.",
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
      url: "/writing/synone-a-life-app-that-works-offline",
    },
  },
  {
    id: "studia",
    name: "Studia",
    label: "Offline study planner",
    preview: "Organize course notes and schedule reviews with spaced repetition.",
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
    preview: "Ask questions about your documents and check the source of each answer.",
    year: "2026",
    isNew: true,
    image: "/projects/synapse-chat.webp",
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
    preview: "Start a SaaS product with web, mobile and API projects already connected.",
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
    github: "https://github.com/shabirkhan-dev/starter",
    live: "https://starter-two-henna.vercel.app",
  },

];

export type Job = {
  company: string;
  logo?: string;
  role: string;
  /** Shown next to the role when it is not a full-time job. */
  type?: "Contract" | "Part-time";
  summary: string;
  from: string;
  /** "Now" for a current role. */
  to: string;
};

/** Client and employment roles by end date; independently founded products are in Highlights. */
export const work: Job[] = [
  {
    company: "Nexora AI",
    role: "Senior Frontend Lead",
    type: "Contract",
    summary: "Led five frontend engineers and redesigned Auspira’s frontend around shared components, cutting duplicate code by over 50%.",
    from: "Aug 2026",
    to: "Nov 2026",
  },
  {
    company: "Kansai Group",
    logo: "/companies/kansai.png",
    role: "Frontend Engineer, Web and Mobile",
    type: "Part-time",
    summary: "Built the web and mobile apps for an Osaka vehicle exporter. Halved API payloads by returning only the data each screen needed.",
    from: "May 2024",
    to: "Jun 2026",
  },
  {
    company: "Excelorithm",
    logo: "/companies/excelorithm.png",
    role: "Lead Frontend Engineer",
    summary: "Led the frontend rebuild of BullseyeEngagement, a US HR platform used by PepsiCo, Intel and Emory University. Server rendering and caching helped key pages load 35% faster. Redesigning data access cut server load by 20%.",
    from: "May 2023",
    to: "Jul 2025",
  },
  {
    company: "Revoxai",
    role: "Senior Full-Stack Developer",
    summary: "Connected a Next.js learning platform to AI services through Node.js APIs.",
    from: "Mar 2021",
    to: "May 2023",
  },
  {
    company: "Independent",
    role: "Software Developer",
    summary: "Built web and mobile applications for freelance and direct client engagements.",
    from: "Feb 2018",
    to: "Jan 2021",
  },
];

// Full-colour artwork, single-colour marks and symbols for unbranded concepts.
export type Skill = { name: string } & (
  | { logo: string }
  | { icon: string; hex?: string }
  | { symbol: "agents" | "retrieval" | "api" }
);

export type SkillGroup = {
  area: string;
  art: "devices" | "database" | "package" | "stars";
  project: Highlight["id"];
  example: string;
  items: Skill[];
};

export const skills: SkillGroup[] = [
  {
    area: "Web & mobile",
    art: "devices",
    project: "synone",
    example: "I built Synone to save edits on the phone first. You can log a workout offline and sync it when you reconnect.",
    items: [
      { name: "React 19", icon: "react", hex: "16BCE2" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "TypeScript", logo: "typescript.svg" },
      { name: "Tailwind CSS", icon: "tailwindcss", hex: "06B6D4" },
      { name: "React Native", icon: "react", hex: "16BCE2" },
      { name: "Expo", icon: "expo" },
      { name: "SolidJS", logo: "solid.svg" },
      { name: "Zustand", logo: "zustand.webp" },
      { name: "TanStack Query", icon: "reactquery", hex: "FF4154" },
      { name: "Design systems", logo: "figma.svg" },
    ],
  },
  {
    area: "Backend & data",
    art: "database",
    project: "grid",
    example: "In Grid, the runner keeps tasks going even after you close the browser. It streams agent activity and results over WebSockets.",
    items: [
      { name: "Node.js", icon: "nodedotjs", hex: "5FA04E" },
      { name: "Rust", icon: "rust" },
      { name: "PostgreSQL", logo: "postgresql.svg" },
      { name: "NestJS", icon: "nestjs", hex: "E0234E" },
      { name: "Hono", icon: "hono", hex: "E36002" },
      { name: "Bun", logo: "bun.svg" },
      { name: "Go", icon: "go", hex: "00ADD8" },
      { name: "Express", icon: "express" },
      { name: "Redis", icon: "redis", hex: "FF4438" },
      { name: "SQLite", icon: "sqlite", hex: "0F80CC" },
      { name: "Drizzle", icon: "drizzle", hex: "9BCE2E" },
      { name: "Prisma", icon: "prisma" },
    ],
  },
  {
    area: "Testing & deployment",
    art: "package",
    project: "starter",
    example: "I put Starter’s web app, mobile app, API and docs in one Bun workspace so they share TypeScript settings and a single CI pipeline.",
    items: [
      { name: "Docker", icon: "docker", hex: "2496ED" },
      { name: "AWS", logo: "amazonwebservices.svg" },
      { name: "GitHub Actions", icon: "githubactions", hex: "2088FF" },
      { name: "Azure Pipelines", logo: "azurepipelines.svg" },
      { name: "Vitest", icon: "vitest", hex: "6E9F18" },
      { name: "Biome", icon: "biome", hex: "60A5FA" },
      { name: "Lefthook", icon: "lefthook", hex: "FF1E1E" },
    ],
  },
  {
    area: "AI & search",
    art: "stars",
    project: "synapse",
    example: "I built an inspector in Synapse to compare keyword, vector and hybrid search. Each answer links back to the passage it came from.",
    items: [
      { name: "Claude Code", icon: "claude", hex: "D97757" },
      { name: "Codex", logo: "codex.svg" },
      { name: "LLM APIs", symbol: "api" },
      { name: "ACP agents", symbol: "agents" },
      { name: "RAG", symbol: "retrieval" },
      { name: "Local models", icon: "ollama" },
    ],
  },
];
