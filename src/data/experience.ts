export interface ProjectExperienceItem {
  period: string;
  roleTitle: string;
  context: string;
  summary: string;
  highlights: string[];
}

export const experienceData: ProjectExperienceItem[] = [
  {
    period: "2026 — Present",
    roleTitle: "Backend & Database Engineering Projects",
    context: "Programming Hero Next Level · Independent Practice",
    summary:
      "Designing relational database schemas, writing SQL queries, and building TypeScript, Express.js, and PostgreSQL REST APIs.",
    highlights: [
      "Built the EventHive REST API using Node.js, TypeScript, Express.js, PostgreSQL (pg), bcrypt, and JWT.",
      "Practiced 1:N table relationships, foreign keys, constraints, and SQL JOIN/aggregation queries.",
    ],
  },
  {
    period: "2025 — 2026",
    roleTitle: "Full-Stack Web Application Projects",
    context: "Programming Hero Batch 13 · Personal Projects",
    summary:
      "Built and deployed multi-role Next.js applications connected to custom Express.js REST APIs and MongoDB databases.",
    highlights: [
      "Built Grocify, AuraStudy, SkillSwap, and IdeaVault with authentication, protected routes, and role-based dashboards.",
      "Completed Programming Hero Batch 13 (Certificate of Completion with Excellence, average score 59.70/60).",
    ],
  },
  {
    period: "2024 — 2025",
    roleTitle: "Web Development Foundations",
    context: "Diploma in CST · Early Practice",
    summary:
      "Built a practical foundation in HTML, CSS, JavaScript, and React component design through structured coursework and assignments.",
    highlights: [
      "Created responsive interfaces and interactive DOM projects before transitioning into full-stack TypeScript and backend systems.",
    ],
  },
];
