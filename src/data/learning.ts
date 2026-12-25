export interface CertificateRecord {
  title: string;
  courseName: string;
  issuer: string;
  batch: string;
  credentialId: string;
  coursePeriod: string;
  achievement: string;
  averageScore: string;
  summary: string;
  certificateImage: string;
}

export const learningJourneyData = {
  level1: {
    title: "Programming Hero — Batch 13",
    subtitle: "Complete Web Development Course",
    status: "Completed",
    summary:
      "Completed the Level 1 Complete Web Development Course with Excellence through structured full-stack assignments and practical project builds.",
    highlights: [
      "Certificate of Completion with Excellence",
      "Average assignment score: 59.70/60",
      "Qualified for SCIC, EJP, and SCPC tracks",
    ],
  },
  level1Certificate: {
    title: "Certificate of Completion with Excellence",
    courseName: "Complete Web Development Course",
    issuer: "Programming Hero",
    batch: "Batch 13",
    credentialId: "WEB13-3963",
    coursePeriod: "01 January 2026 – 17 August 2026",
    achievement: "Completion with Excellence",
    averageScore: "59.70/60",
    summary:
      "Awarded upon completing Programming Hero Batch 13 with an average assignment score of 59.70/60.",
    certificateImage: "/lvl-1.png",
  } satisfies CertificateRecord,
  level2: {
    title: "Programming Hero Next Level — Currently Pursuing",
    subtitle: "Next Level Software Development (Level 2)",
    status: "Currently Pursuing",
    curriculumUrl: "https://next.programming-hero.com/en",
    summary:
      "Continuing beyond Level 1 to deepen backend engineering, relational database design, scalable SaaS architecture, production deployment, and AI-powered systems. These represent active learning goals rather than completed skills.",
    directions: [
      "TypeScript and scalable backend development",
      "Database design and optimization",
      "Full-stack SaaS development",
      "Production deployment",
      "AI-powered application development",
    ],
  },
};
