export type SkillCategory =
  | "Frontend Development"
  | "Backend Development"
  | "Database & Data Management"
  | "Development Tools";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  description: string;
}

export const skillCategories: SkillCategory[] = [
  "Frontend Development",
  "Backend Development",
  "Database & Data Management",
  "Development Tools",
];

// Curated subset of existing skills shown by default under the "Core" filter
export const coreSkillNames: string[] = [
  "TypeScript",
  "Next.js",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "MongoDB",
];

export const skillsData: SkillItem[] = [
  // Frontend Development
  {
    name: "HTML",
    category: "Frontend Development",
    description: "Semantic markup and accessible document structure",
  },
  {
    name: "CSS",
    category: "Frontend Development",
    description: "Responsive layouts, visual styling, and transitions",
  },
  {
    name: "JavaScript",
    category: "Frontend Development",
    description: "Client and server-side application logic with ES6+",
  },
  {
    name: "TypeScript",
    category: "Frontend Development",
    description: "Type-safe interfaces and maintainable codebases",
  },
  {
    name: "React",
    category: "Frontend Development",
    description: "Component-based user interfaces and state management",
  },
  {
    name: "Next.js",
    category: "Frontend Development",
    description: "App Router, routing architecture, and static/SSR builds",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend Development",
    description: "Utility-first styling and responsive design systems",
  },

  // Backend Development
  {
    name: "Node.js",
    category: "Backend Development",
    description: "Server-side JavaScript runtime and backend services",
  },
  {
    name: "Express.js",
    category: "Backend Development",
    description: "Routing, middleware pipelines, and request validation",
  },
  {
    name: "REST APIs",
    category: "Backend Development",
    description: "Structured API endpoints, status handling, and JSON contracts",
  },
  {
    name: "Authentication",
    category: "Backend Development",
    description: "Session workflows, password hashing, and route protection",
  },
  {
    name: "JWT",
    category: "Backend Development",
    description: "Stateless token signing, verification, and role checks",
  },

  // Database & Data Management
  {
    name: "MongoDB",
    category: "Database & Data Management",
    description: "Document modeling, collections, and CRUD operations",
  },
  {
    name: "PostgreSQL",
    category: "Database & Data Management",
    description: "Relational database tables, pooling, and ACID integrity",
  },
  {
    name: "SQL",
    category: "Database & Data Management",
    description: "Schema constraints, foreign keys, joins, and queries",
  },

  // Development Tools
  {
    name: "Git",
    category: "Development Tools",
    description: "Version control, branching, and change tracking",
  },
  {
    name: "GitHub",
    category: "Development Tools",
    description: "Repository hosting, collaboration, and code management",
  },
  {
    name: "VS Code",
    category: "Development Tools",
    description: "Primary code editor for full-stack development workflows",
  },
  {
    name: "Vercel",
    category: "Development Tools",
    description: "Web application and API deployment platform",
  },
  {
    name: "Postman",
    category: "Development Tools",
    description: "API endpoint testing, headers, and payload inspection",
  },
];

export const areasOfFocus: { title: string; summary: string }[] = [
  {
    title: "Backend Engineering",
    summary: "Designing clean server logic, validation, and reliable API endpoints.",
  },
  {
    title: "Database Design & Management",
    summary: "Structuring relational and document data models for integrity.",
  },
  {
    title: "Scalable Web Applications",
    summary: "Writing maintainable TypeScript codebases that grow cleanly.",
  },
  {
    title: "Full-Stack Development",
    summary: "Connecting responsive Next.js interfaces with backend services.",
  },
  {
    title: "Software Deployment",
    summary: "Shipping, configuring, and maintaining production web builds.",
  },
];
