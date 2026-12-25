export interface AchievementItem {
  title: string;
  issuer: string;
  badge: string;
  detail: string;
}

export const educationData = {
  degree: "Diploma in Engineering",
  department: "Computer Science & Technology",
  currentInstitute: "Brahmanbaria Polytechnic Institute",
  currentSemester: "6th Semester",
  currentSemesterNumber: 6,
  totalSemesters: 8,
  expectedCompletion: "December 2027",
  statusLabel: "6th Semester · In Progress",
  description:
    "Pursuing a 4-year Diploma in Computer Science & Technology while building full-stack and backend web applications alongside coursework.",
  milestones: [
    {
      institute: "Habiganj Polytechnic Institute",
      detail: "Completed 1st to 3rd Semester",
      note: "Studied from 1st through 3rd semester before transferring to Brahmanbaria Polytechnic Institute.",
      isCurrent: false,
    },
    {
      institute: "Brahmanbaria Polytechnic Institute",
      period: "4th Semester – Present",
      detail: "6th Semester · Currently Studying",
      note: "Continued from the 4th semester; currently in the ongoing 6th semester (expected completion: December 2027).",
      isCurrent: true,
    },
  ],
};

export const achievementsData: AchievementItem[] = [
  {
    title: "Programming Hero Batch 13 — Completion with Excellence",
    issuer: "Complete Web Development Course · Credential ID: WEB13-3963",
    badge: "Avg Score: 59.70/60",
    detail:
      "Completed the Level 1 Complete Web Development Course (01 January 2026 – 17 August 2026) and earned the Certificate of Completion with Excellence.",
  },
  {
    title: "SCIC Qualified",
    issuer: "Programming Hero · Super Charged Intensive Camp",
    badge: "Qualified",
    detail:
      "Selected for the post-course intensive problem-solving and production-focused camp based on core performance.",
  },
  {
    title: "EJP & SCPC Selected",
    issuer: "Programming Hero",
    badge: "Selected",
    detail:
      "Selected for Early Job Placement (EJP) and SCPC tracks during the Programming Hero Batch 13 journey.",
  },
];
