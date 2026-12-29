export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export interface ProjectData {
  id: string;
  slug: string;
  title: string;
  category: string;
  status:
    | "Full-Stack App"
    | "Backend & Database"
    | "Frontend App"
    | "Creative Project"
    | "Archive";
  group?: "development" | "creative";
  accent?: "amber" | "indigo";
  role?: string;
  featured?: boolean;
  shortDescription: string;
  fullDescription: string;
  purpose?: string;
  developmentApproach?: string;
  myContribution: string;
  image: string;
  liveUrl: string;
  clientGithub?: string;
  serverGithub?: string;
  companionRepo?: {
    label: string;
    url: string;
  };
  technologies: string[];
  keyFeatures: string[];
  challenges: ChallengeSolution[] | string[];
  futureImprovements: string[];
}

export const projectsData: ProjectData[] = [
  {
    id: "grocify",
    slug: "grocify",
    title: "Grocify",
    category: "Online Grocery / E-commerce Platform",
    status: "Full-Stack App",
    group: "development",
    featured: true,
    shortDescription:
      "Farm-to-door organic grocery platform with category browsing, cart & Cash on Delivery checkout, authentication, and an AI shopping assistant.",
    fullDescription:
      "Grocify is a full-stack e-commerce application for online organic grocery shopping. Customers can browse produce across 8+ categories, search and filter items, manage a cart with live pricing, apply promo deals, and place orders with Cash on Delivery. A separate Express + MongoDB REST API manages products, users, orders, and Gemini-powered product assistance.",
    myContribution:
      "Built both the Next.js TypeScript frontend and the Express + MongoDB REST API, wired Better Auth / JWT session handling, implemented cart and COD checkout flows, and integrated the Ask Grocify AI endpoint.",
    image: "/grocify.png",
    liveUrl: "https://grocify-client-three.vercel.app/",
    clientGithub: "https://github.com/SBHimel/grocify-client",
    serverGithub: "https://github.com/SBHimel/grocify-server",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "HeroUI",
      "Better Auth",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Gemini AI API",
    ],
    keyFeatures: [
      "8+ organic grocery categories with live search and filtering",
      "Persistent shopping cart with real-time price and promo calculation",
      "Protected checkout routes with Better Auth & JWT verification",
      "Cash on Delivery order placement backed by MongoDB collections",
      "Ask Grocify AI assistant connected via Express API",
      "Responsive layout across mobile, tablet, and desktop screens",
    ],
    challenges: [
      {
        challenge: "Connecting natural-language AI product queries to real store inventory.",
        solution:
          "Built a dedicated backend endpoint using @google/generative-ai that passes structured product context so recommendations match actual catalog items.",
      },
      {
        challenge: "Keeping client cart state and server-side order submission consistent.",
        solution:
          "Separated cart state management cleanly from API validation and protected checkout routes with token verification.",
      },
    ],
    futureImprovements: [
      "Complete end-to-end Stripe payment confirmation webhooks alongside Cash on Delivery",
      "Order status timeline and delivery tracking updates for customers",
      "Admin inventory management and stock-level alerts",
    ],
  },
  {
    id: "eventhive",
    slug: "eventhive",
    title: "EventHive",
    category: "Backend REST API & PostgreSQL System",
    status: "Backend & Database",
    group: "development",
    featured: true,
    shortDescription:
      "TypeScript, Express.js, and PostgreSQL backend API for event management and ticket booking with JWT auth, role checks, and seat validation.",
    fullDescription:
      "EventHive is a backend REST API and relational database project built for managing events and booking tickets. Users register as attendees or organizers, authenticate with bcrypt-hashed passwords and JWT tokens, create/update/delete their own events, and book or cancel tickets. The server verifies available seats before confirming bookings and calculates total ticket prices automatically.",
    myContribution:
      "Designed the PostgreSQL relational schema (users, events, bookings), wrote SQL queries and constraints, and implemented the Express + TypeScript REST API deployed on Vercel.",
    image: "/eventhive.svg",
    liveUrl: "https://eventhive-eight-rho.vercel.app",
    serverGithub: "https://github.com/SBHimel/Next-Ass-2_EventHive",
    companionRepo: {
      label: "SQL Schema & Query Design",
      url: "https://github.com/SBHimel/EventHive-Assignment-3",
    },
    technologies: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "SQL",
      "pg",
      "bcrypt",
      "JWT",
    ],
    keyFeatures: [
      "Role-based access control for Attendee and Organizer accounts",
      "PostgreSQL relational tables with primary keys, foreign keys, and constraints",
      "Automatic seat availability check and ticket total calculation before booking",
      "Booking cancellation workflow that preserves booking history",
      "JWT-protected routes with bcrypt password hashing",
      "Companion SQL assignment covering JOIN, NOT EXISTS, GROUP BY, and revenue reports",
    ],
    challenges: [
      {
        challenge: "Preventing overbooking and keeping organizer permissions strictly scoped.",
        solution:
          "Enforced role checks in Express middleware, blocked organizers from booking their own events, and validated available_seats before updating booking records.",
      },
      {
        challenge: "Maintaining accurate seat counts when bookings are cancelled.",
        solution:
          "Preserved cancelled rows in the bookings table for audit history while restoring seats on cancellation.",
      },
    ],
    futureImprovements: [
      "Wrap booking creation and seat updates in explicit PostgreSQL transactions (BEGIN/COMMIT)",
      "Add pagination, date filtering, and search query parameters on public event listings",
      "Build a lightweight Next.js frontend dashboard on top of the live API",
    ],
  },
  {
    id: "aurastudy",
    slug: "aurastudy",
    title: "AuraStudy",
    category: "Learning Management System / EdTech",
    status: "Full-Stack App",
    group: "development",
    featured: true,
    shortDescription:
      "Learning Management System with Student, Instructor, and Admin dashboards, Better Auth + Google SSO, course management, and AI guidance.",
    fullDescription:
      "AuraStudy is a full-stack EdTech platform built to organize courses, student progress, and role-specific workflows. It supports Student, Instructor, and Administrator dashboards, Google OAuth alongside email authentication, interactive charts with Recharts, and AI-assisted study guidance.",
    myContribution:
      "Developed the Next.js frontend with HeroUI and Framer Motion, configured Better Auth with Google SSO, and built the TypeScript + Express + MongoDB backend with AI SDK integration.",
    image: "/aura.png",
    liveUrl: "https://aurastudy-rouge.vercel.app/",
    clientGithub: "https://github.com/SBHimel/AuraStudy-client",
    serverGithub: "https://github.com/SBHimel/AuraStudy-server",
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "HeroUI",
      "Better Auth",
      "Framer Motion",
      "Recharts",
      "TypeScript",
      "Express.js",
      "MongoDB",
    ],
    keyFeatures: [
      "Student, Instructor, and Administrator role-based dashboards",
      "Better Auth authentication with Google SSO and demo login",
      "Protected role routes and persistent user sessions",
      "Course browsing and learning progress analytics",
      "AI-assisted study guidance via Express backend",
    ],
    challenges: [
      {
        challenge: "Isolating Student, Instructor, and Admin views cleanly without route leakage.",
        solution:
          "Created role-guarded navigation and server-side session validation so each role lands on its scoped workspace.",
      },
      {
        challenge: "Coordinating Better Auth sessions between Next.js and a separate Express API.",
        solution:
          "Verified session tokens via jose-cjs on the Express server and standardized API error responses.",
      },
    ],
    futureImprovements: [
      "Add structured quizzes and automated course completion certificates",
      "Introduce module-by-module video progress persistence",
      "Expand instructor analytics with cohort completion metrics",
    ],
  },
  {
    id: "skillswap",
    slug: "skillswap",
    title: "SkillSwap",
    category: "Skill-Sharing & Freelancing Platform",
    status: "Full-Stack App",
    group: "development",
    featured: true,
    shortDescription:
      "Skill-sharing and freelance service marketplace featuring Freelancer, Client, and Admin dashboards, Better Auth, and account status protection.",
    fullDescription:
      "SkillSwap connects people offering services with clients looking for specific skills. Built with Next.js, HeroUI, Better Auth, Express.js, and MongoDB, it provides tailored dashboards for freelancers, clients, and administrators—including real-time account status verification during sign-in.",
    myContribution:
      "Built the client-side App Router pages, HeroUI dashboard views, Better Auth + Google OAuth integration, and the Express + MongoDB REST API including admin account-status checks.",
    image: "/skill.png",
    liveUrl: "https://skillswap-client-one.vercel.app/",
    clientGithub: "https://github.com/SBHimel/skillswap-a10-client",
    serverGithub: "https://github.com/SBHimel/skillswap-a10-server",
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "HeroUI",
      "Better Auth",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    keyFeatures: [
      "Freelancer, Client, and Admin role-based dashboards",
      "Email/password and Google OAuth authentication with Better Auth",
      "Real-time blocked-account check via Express admin endpoint",
      "Service discovery and category browsing interface",
      "Responsive layout across mobile and desktop viewports",
    ],
    challenges: [
      {
        challenge: "Preventing blocked users from accessing private dashboards after OAuth login.",
        solution:
          "Added a dedicated /admin/users/check-status verification step that intercepts blocked accounts before granting dashboard access.",
      },
      {
        challenge: "Preventing private dashboards from losing session state on page reload.",
        solution:
          "Used Better Auth session hooks with clean loading states before enforcing client-side redirects.",
      },
    ],
    futureImprovements: [
      "Add real-time client-freelancer messaging and proposal status updates",
      "Add verified service reviews and milestone escrow tracking",
      "Migrate server codebase to strict TypeScript",
    ],
  },
  {
    id: "the-hidden-chapter",
    slug: "the-hidden-chapter",
    title: "The Hidden Chapter",
    category: "Interactive Narrative Web Experience",
    status: "Creative Project",
    group: "creative",
    accent: "amber",
    role: "Solo Developer",
    shortDescription:
      "A story-driven, chapter-by-chapter web experience blending quiet wishes on the surface with hidden clues, memories, and a final letter.",
    fullDescription:
      "The Hidden Chapter is an independent creative web project designed to blur the line between a personal website and an interactive story. What starts as a calm collection of wishes gradually reveals a hidden entrance into sequenced chapters, diary pages, symbolic discoveries, and a final letter—backed by Express, MongoDB, and JWT cookie tokens.",
    purpose:
      "Created to explore how a web interface can hold quiet storytelling, pacing, and personal writing rather than behaving like a standard dashboard or landing page.",
    developmentApproach:
      "Built the frontend in Next.js and TypeScript with Framer Motion for restrained chapter transitions, paired with a dedicated Express + MongoDB + JWT cookie backend to persist chapter progression.",
    myContribution:
      "Solo Developer — independently conceptualized, wrote, designed, built, and deployed both the Next.js experience and the Express + MongoDB backend.",
    image: "/the-hidden-chapter.png",
    liveUrl: "https://the-hidden-chapter.vercel.app/",
    clientGithub: "https://github.com/SBHimel/The-Hidden-Chapter",
    serverGithub: "https://github.com/SBHimel/The-Hidden-Chapter-server",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "JWT",
      "Express.js",
      "MongoDB",
    ],
    keyFeatures: [
      "Calm public wishes page concealing an interactive hidden entrance",
      "Multi-chapter progressive discovery flow with diary pages and symbolic clues",
      "Smooth chapter transitions built with Framer Motion",
      "JWT cookie-based chapter progression state",
      "Express + MongoDB backend storing chapter notes and unlock states",
    ],
    challenges: [
      {
        challenge: "Keeping narrative pacing intuitive without spoiling hidden interactions.",
        solution:
          "Designed subtle visual cues and progressive unlock states using cookies and JWT tokens.",
      },
    ],
    futureImprovements: [
      "Add optional ambient audio controls with accessible mute/playback toggles",
      "Support shareable chapter bookmarks for returning readers",
    ],
  },
  {
    id: "hfts-horizon",
    slug: "hfts-horizon",
    title: "HFTS Horizon",
    category: "Countdown & Memory Sharing Platform",
    status: "Creative Project",
    group: "creative",
    accent: "indigo",
    role: "Solo Developer",
    shortDescription:
      "An evergreen New Year countdown and memory-sharing platform featuring animated sky lanterns, a Memory Vault, and a midnight preview mode.",
    fullDescription:
      "HFTS Horizon is an independent creative web application built as an evergreen midnight beacon for New Year countdowns, floating sky lantern wishes, and shared memories. Visitors can watch the live countdown to 2027 (UTC+6), release glowing sky lanterns, explore the Memory Vault, or preview the midnight celebration.",
    purpose:
      "Designed to turn a simple New Year countdown into an atmospheric, interactive memory space where wishes float across a quiet night sky.",
    developmentApproach:
      "Developed the client with Next.js 16, TypeScript, Tailwind CSS v4, Framer Motion, and Better Auth, connected to an Express 5 + Mongoose backend managing lantern lifecycles and saved memories.",
    myContribution:
      "Solo Developer — independently conceptualized, designed, engineered, and deployed the frontend, lantern animations, Better Auth flow, and Express 5 + Mongoose API.",
    image: "/hfts-horizon.png",
    liveUrl: "https://hfts-horizon.vercel.app/",
    clientGithub: "https://github.com/SBHimel/HFTS-client",
    serverGithub: "https://github.com/SBHimel/HFTS-Server",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Better Auth",
      "Express.js",
      "MongoDB",
      "Mongoose",
    ],
    keyFeatures: [
      "Live New Year 2027 countdown timer (Days, Hours, Minutes, Seconds in UTC+6)",
      "Animated floating sky lanterns with custom flicker, sway, and glow keyframes",
      "Release a Lantern and Memory Vault interactive workflows",
      "Preview Midnight mode to experience the celebration state ahead of time",
      "Better Auth authentication paired with Express 5 and Mongoose lifecycle scripts",
    ],
    challenges: [
      {
        challenge: "Rendering multiple animated sky lanterns smoothly without crowding the countdown.",
        solution:
          "Combined lightweight CSS keyframe animations (flicker, sway, drift) with positioned sky layers around the central countdown focus.",
      },
      {
        challenge: "Managing lantern lifecycles and user-submitted memories across client and server.",
        solution:
          "Structured dedicated Mongoose models and initialization scripts in the Express 5 server alongside Better Auth session handling.",
      },
    ],
    futureImprovements: [
      "Add seasonal theme presets for future annual countdown milestones",
      "Expand Memory Vault filtering and private/public visibility controls",
    ],
  },
  {
    id: "ideavault",
    slug: "ideavault",
    title: "IdeaVault",
    category: "Startup Idea Sharing Platform",
    status: "Full-Stack App",
    shortDescription:
      "Community platform where users publish, search, filter, and discuss startup ideas with real-time MongoDB regex search and comment CRUD.",
    fullDescription:
      "IdeaVault allows creators to pitch startup ideas, browse concepts by sector, run case-insensitive searches powered by MongoDB $regex queries, and engage in discussions using an authenticated add/edit/delete comment system.",
    myContribution:
      "Built the Next.js frontend with theme toggling and Axios data fetching, plus the Express + MongoDB backend for idea CRUD and authenticated comments.",
    image: "/idea.png",
    liveUrl: "https://ideavault-inky.vercel.app/",
    clientGithub: "https://github.com/SBHimel/ideavault",
    serverGithub: "https://github.com/SBHimel/ideavault-server",
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "HeroUI",
      "Axios",
      "Better Auth",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
    ],
    keyFeatures: [
      "Startup idea publishing and dynamic category filtering",
      "Real-time case-insensitive search powered by MongoDB $regex",
      "Authenticated comment CRUD (add, edit, delete)",
      "Light and dark theme toggle",
    ],
    challenges: [
      {
        challenge: "Ensuring only comment authors can edit or delete their comments.",
        solution:
          "Verified user identity on the Express server via JWT/session checks before allowing update or delete queries.",
      },
    ],
    futureImprovements: [
      "Add upvoting and bookmarking for trending ideas",
      "Add pagination and tag-based filtering",
    ],
  },
  {
    id: "opal-tiles",
    slug: "opal-tiles",
    title: "Opal Tiles Gallery",
    category: "Catalog & Showcase",
    status: "Full-Stack App",
    shortDescription:
      "Architectural tile catalog with authentication, search, detailed product views, and GSAP animations.",
    fullDescription:
      "Opal Tiles Gallery is a responsive showcase web application built with Next.js, Tailwind CSS, MongoDB, and GSAP transitions, allowing visitors to search tiles and inspect detailed views.",
    myContribution:
      "Built the responsive grid layout, search filtering, authentication flow, and GSAP scroll transitions.",
    image: "/project-1.png",
    liveUrl: "https://tiles-gallery-opal.vercel.app/",
    clientGithub: "https://github.com/SBHimel/Tiles-Gallery",
    technologies: ["Next.js", "Tailwind CSS", "MongoDB", "GSAP"],
    keyFeatures: [
      "Searchable architectural tile catalog",
      "Detailed item view pages",
      "GSAP scroll-triggered transitions",
    ],
    challenges: [
      {
        challenge: "Keeping GSAP animations smooth across varying viewport widths.",
        solution:
          "Scoped GSAP contexts cleanly and tested responsive grid breakpoints across mobile and desktop.",
      },
    ],
    futureImprovements: [
      "Add an admin dashboard for uploading and organizing new tile collections",
    ],
  },
  {
    id: "pixen-studio",
    slug: "pixen-studio",
    title: "Pixen Studio",
    category: "Photography Service Marketplace",
    status: "Full-Stack App",
    shortDescription:
      "Photography service showcase and marketplace built with Next.js, Tailwind CSS, Firebase auth, and Framer Motion.",
    fullDescription:
      "Pixen Studio features photography service listings, service CRUD flows, authentication, and client reviews styled with smooth Framer Motion transitions.",
    myContribution:
      "Implemented the responsive service listing pages, Firebase authentication, and Framer Motion page transitions.",
    image: "/project-2.png",
    liveUrl: "https://pixen-pearl.vercel.app/",
    clientGithub: "https://github.com/SBHimel/pixen",
    technologies: ["Next.js", "React", "Tailwind CSS", "Firebase", "Framer Motion"],
    keyFeatures: [
      "Service listing and detail views",
      "Firebase user authentication",
      "Smooth Framer Motion UI transitions",
    ],
    challenges: [
      {
        challenge: "Orchestrating page transitions without causing layout shift.",
        solution:
          "Used consistent container heights and GPU-friendly transform animations.",
      },
    ],
    futureImprovements: [
      "Add booking calendar availability and client gallery previews",
    ],
  },
  {
    id: "dragon-news",
    slug: "dragon-news",
    title: "Dragon News",
    category: "News Portal",
    status: "Frontend App",
    shortDescription:
      "Dynamic news portal with category-wise filtering, server-side rendering, and Auth.js authentication.",
    fullDescription:
      "Dragon News organizes news articles by category using Next.js server-side rendering, Tailwind CSS, and Auth.js session handling.",
    myContribution:
      "Implemented category-based filtering, article detail routing, and Auth.js session integration.",
    image: "/project-3.png",
    liveUrl: "https://dragon-news-project-in-next.vercel.app/",
    clientGithub: "https://github.com/SBHimel/dragon-news-project-in-next",
    technologies: ["Next.js", "Tailwind CSS", "Auth.js"],
    keyFeatures: [
      "Category-wise news filtering",
      "Server-side rendered pages",
      "Auth.js user authentication",
    ],
    challenges: [
      {
        challenge: "Handling Auth.js session state across server and client components.",
        solution:
          "Separated protected article details from public category feeds using Next.js App Router conventions.",
      },
    ],
    futureImprovements: [
      "Add saved article bookmarks and search filtering",
    ],
  },
  {
    id: "keen-keeper",
    slug: "keen-keeper",
    title: "Keen Keeper",
    category: "Task Management",
    status: "Archive",
    shortDescription:
      "Task management application built during Programming Hero Level 1 with React and Firebase.",
    fullDescription:
      "An early React and Firebase learning project focused on task state management, authentication, and real-time syncing.",
    myContribution:
      "Built the React task interface and connected Firebase state synchronization.",
    image: "/project-4.png",
    liveUrl: "https://keen-keeper-created-by-himel.netlify.app/",
    clientGithub: "https://github.com/SBHimel/Assignment-7-for-submit",
    technologies: ["React", "Firebase"],
    keyFeatures: [
      "Task creation and status updates",
      "Firebase real-time synchronization",
    ],
    challenges: [
      {
        challenge: "Preventing redundant re-renders from Firebase listeners.",
        solution:
          "Cleaned up effect subscriptions on unmount and structured component state cleanly.",
      },
    ],
    futureImprovements: [
      "Add priority filters and due-date reminders",
    ],
  },
  {
    id: "assignment-5",
    slug: "assignment-5",
    title: "Assignment 5 — Interactive JS",
    category: "Early Foundation Project",
    status: "Archive",
    shortDescription:
      "Early web development assignment practicing JavaScript form handling, DOM updates, and structured CSS styling.",
    fullDescription:
      "Built during the foundational JavaScript module to practice form validation, event listeners, and synchronous DOM updates.",
    myContribution:
      "Wrote all HTML, CSS, and vanilla JavaScript DOM interaction logic.",
    image: "/img-3.png",
    liveUrl: "https://sbhimel.github.io/Assignment-5-for-submit/",
    clientGithub: "https://github.com/SBHimel/Assignment-5-for-submit",
    technologies: ["HTML", "CSS", "JavaScript"],
    keyFeatures: [
      "Form input handling and validation",
      "Dynamic DOM rendering",
      "Responsive layout styling",
    ],
    challenges: [
      {
        challenge: "Managing multiple DOM nodes reliably without a UI framework.",
        solution:
          "Organized event handlers into small helper functions for each interactive element.",
      },
    ],
    futureImprovements: [
      "Refactor into reusable React components with TypeScript types",
    ],
  },
];
