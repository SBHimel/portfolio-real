export interface SocialLink {
  name: string;
  href: string;
  handle: string;
}

export interface VideoResumeConfig {
  isReady: boolean;
  title: string;
  durationLimit: string;
  videoUrl: string;
  shareUrl: string;
  embedType: "youtube" | "loom" | "drive" | "mp4" | "none";
  description: string;
  outline: {
    timestamp: string;
    topic: string;
    summary: string;
  }[];
}

export const profileData = {
  name: "S.B. Himel",
  fullName: "S.B. Himel",
  legalFullName: "MD. Safoan Bhuiyan Himel",
  designation: "Full-Stack Web Developer",
  focusLine: "Backend Development · Database-Driven Applications · Full-Stack Web Apps",
  location: "Ashuganj, Brahmanbaria, Bangladesh",
  email: "s.b.himel21@gmail.com",
  phone: "+8801840385793",
  whatsapp: "+880 1840-385793",
  whatsappHref: "https://wa.me/8801840385793",
  portfolioUrl: "https://himel-portfolio-brown.vercel.app/",
  photo: "/himel.jpeg",
  resumeUrl:
    "https://drive.google.com/uc?export=download&id=1OzvaNrKqj6KnrErJawggpM-F28eIMqV4",
  resumeViewUrl:
    "https://drive.google.com/file/d/1OzvaNrKqj6KnrErJawggpM-F28eIMqV4/view",
  web3FormsAccessKey: "9c8ff722-9b06-4de7-a3f0-3eb18f49c17e",
  heroIntro: [
    "I'm S.B. Himel.",
    "I'm a Full-Stack Web Developer focused on building practical web applications, backend systems, and database-driven solutions.",
    "I enjoy learning by building, solving problems, and continuously improving my engineering skills.",
  ],
  aboutParagraphs: [
    "I'm MD. Safoan Bhuiyan Himel, and my journey into web development started with curiosity about how applications work behind the user interface. After learning the fundamentals of HTML, CSS, and JavaScript, I completed Programming Hero Batch 13 (Level 1) and transitioned from static pages to building full-stack applications with React, Next.js, Node.js, and Express.",
    "Through building real projects, my main interest shifted toward the backend and data layer—designing REST APIs, implementing authentication, and structuring databases with MongoDB and PostgreSQL. I am currently in the 6th semester of my Diploma in Computer Science & Technology while pursuing Programming Hero Next Level.",
    "Outside of engineering, I enjoy creative writing and storytelling—including interactive narrative projects like The Hidden Chapter. I value clear structure, steady progress, and practical problem-solving.",
  ],
  socialLinks: [
    {
      name: "GitHub",
      href: "https://github.com/SBHimel",
      handle: "@SBHimel",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/sbhimel/",
      handle: "in/sbhimel",
    },
    {
      name: "X (Twitter)",
      href: "https://x.com/himel2nd",
      handle: "@himel2nd",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/s.b.himel3/",
      handle: "@s.b.himel3",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/s.b.himel.669113",
      handle: "s.b.himel",
    },
  ] satisfies SocialLink[],
  videoResume: {
    isReady: true,
    title: "S.B. Himel — Developer Video Introduction",
    durationLimit: "1 min 55 sec",
    videoUrl: "https://youtu.be/-3taSj1aHdA",
    shareUrl: "https://youtu.be/-3taSj1aHdA",
    embedType: "youtube",
    description:
      "Take a moment to learn about my journey, technical interests, and aspirations as an aspiring Full-Stack Web Developer.",
    outline: [
      {
        timestamp: "0:00 – 0:20",
        topic: "Professional Designation",
        summary:
          "Introduction as S.B. Himel, Full-Stack Web Developer focusing on backend systems and database-driven applications.",
      },
      {
        timestamp: "0:20 – 0:50",
        topic: "Coding & Project Journey",
        summary:
          "From Programming Hero Level 1 fundamentals to building full-stack apps and PostgreSQL/Express APIs in Level 2.",
      },
      {
        timestamp: "0:50 – 1:25",
        topic: "What I Have Learned",
        summary:
          "Next.js, TypeScript, Express.js REST APIs, authentication flows, and MongoDB/PostgreSQL schema design.",
      },
      {
        timestamp: "1:25 – 1:55",
        topic: "What I Plan to Learn Next",
        summary:
          "Deepening PostgreSQL optimization, scalable SaaS architecture, production deployment, and AI-powered systems.",
      },
    ],
  } as VideoResumeConfig,
};
