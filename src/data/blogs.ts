export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  content: string[];
  takeaways: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "balancing-diploma-exams-and-coding-assignments",
    title: "Beyond the Lines: A Mind That Finds Meaning in Words",
    date: "November 2026",
    readTime: "4 min read",
    category: "Personal Reflection",
    excerpt:
      "On stories, Shayari, quiet observations, and how a love for thoughtful words lives alongside a mind drawn to code.",
    content: [
      "Long before I ever wrote a line of code, I was drawn to words—the kind that stay with you quietly after you finish reading them. Stories, poetry, and Shayari have always felt natural to me because they do not rush to explain everything. They leave room for a reader to pause, notice what sits between two lines, and discover meaning in something ordinary.",
      "I often find myself paying attention to small, passing details: the stillness of an evening sky, the way rain changes the pace of a noisy street, or how a single sentence can capture a thought you had been carrying without knowing how to name it. When you slow down enough to observe, everyday moments rarely feel plain. They carry a quiet rhythm of their own.",
      "Writing is how I give shape to those observations. Thoughts on their own move quickly and loosely; putting them onto a page asks for honesty and care. In poetry and Shayari especially, every word has weight. You learn to listen to tone, to leave out what is unnecessary, and to trust that simplicity often speaks louder than ornament.",
      "People sometimes assume that creative writing and software engineering belong to completely different worlds, but to me they feel closer than they appear. Both begin with imagination and observation, and both ask for patience and structure. Code requires logic and clarity so a system works as intended; writing requires emotional clarity so an idea feels true. One side trains me to think carefully, and the other reminds me why human feeling and perspective matter behind everything we build.",
    ],
    takeaways: [
      "Quiet observation turns ordinary moments into meaningful perspectives.",
      "Good writing, like clean code, values clarity and restraint over noise.",
      "Creativity and technical thinking strengthen each other when they coexist naturally.",
    ],
  },
  {
    slug: "building-eventhive-learning-postgresql-and-backend-apis",
    title: "Between Dreams and Deadlines: Pieces of My Journey",
    date: "December 2026",
    readTime: "5 min read",
    category: "Personal Journey",
    excerpt:
      "From two polytechnic campuses to Programming Hero—navigating exams, assignments, curiosity, and steady growth.",
    content: [
      "My journey into technology grew out of simple curiosity—wanting to understand how the tools and websites I used every day actually worked beneath the surface. Choosing a Diploma in Computer Science & Technology gave that curiosity a home, and over time my interest moved steadily toward programming and web development.",
      "My academic path has also involved change. After completing my 1st through 3rd semesters at Habiganj Polytechnic Institute, I transferred to Brahmanbaria Polytechnic Institute starting from the 4th semester, where I am now in my 6th semester. Adjusting to a new campus and new routines while staying committed to my learning taught me how to stay grounded when surroundings shift.",
      "Alongside college coursework, joining Programming Hero gave my self-learning a clear structure. Finishing Level 1 and moving into Programming Hero Next Level pushed me to build consistently rather than only watching tutorials. Balancing semester exams, lab work, and coding deadlines has not always been easy—there were weeks when academic schedules left very little time—but breaking work into small, honest daily efforts helped me keep moving without losing interest.",
      "Along the way, building practical projects—from full-stack web apps to backend-focused work like EventHive—helped me see where my curiosity naturally leans: understanding how data, servers, and user interfaces connect reliably. More than any single technology, these semesters of balancing dreams with deadlines have shaped how I approach challenges today—with patience, curiosity, and a steady desire to keep becoming a better developer and a more thoughtful person.",
    ],
    takeaways: [
      "Adapting through an institute transfer built resilience and steadier study habits.",
      "Balancing exams with Programming Hero assignments taught consistency over intensity.",
      "Curiosity and patience continue to guide my growth toward backend and full-stack development.",
    ],
  },
];
