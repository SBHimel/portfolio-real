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
    title: "Balancing Polytechnic Exams with Daily Coding and Assignments",
    date: "November 2026",
    readTime: "4 min read",
    category: "Learning Journey",
    excerpt:
      "How I managed semester coursework, an institute transfer, and tight assignment deadlines without burning out.",
    content: [
      "Studying for a Diploma in Computer Science & Technology while keeping up with an intensive web development track is rarely smooth. Between lab reports, semester exams, and transferring from Habiganj Polytechnic Institute to Brahmanbaria Polytechnic Institute, my schedule changed completely more than once.",
      "Early on, I made the mistake of trying to study everything at full speed every day. Whenever exam week arrived, falling behind on coding assignments made me feel like I was losing momentum. Over time, I realized consistency matters more than marathon sessions.",
      "What helped most was separating my day into clear blocks: academic preparation first when exams were close, and at least one focused coding block—even if it was just 60 to 90 minutes to fix one bug, design a schema, or finish one API route. Treating assignments like small deliverables rather than one huge mountain made them manageable.",
      "I am now in my 6th semester and continuing through Programming Hero Next Level. I still do not have every hour perfectly planned, but learning how to keep moving steadily through busy weeks has been just as valuable as any framework I have learned.",
    ],
    takeaways: [
      "Small daily progress beats occasional all-nighters during exam weeks.",
      "Breaking assignments into single endpoints or UI components prevents overwhelm.",
      "Academic computer science theory and hands-on projects reinforce each other.",
    ],
  },
  {
    slug: "building-eventhive-learning-postgresql-and-backend-apis",
    title: "What Building EventHive Taught Me About PostgreSQL and Backend APIs",
    date: "December 2026",
    readTime: "5 min read",
    category: "Backend Engineering",
    excerpt:
      "Moving from MongoDB documents to PostgreSQL tables, foreign keys, and server-side seat availability checks.",
    content: [
      "Before EventHive, most of my backend work used MongoDB with flexible JSON documents. When I started building EventHive with TypeScript, Express.js, and PostgreSQL, I had to think much more carefully about data structure before writing route handlers.",
      "Designing the three core tables—users, events, and bookings—forced me to understand how primary keys, foreign keys, and constraints protect data integrity. Instead of handling everything only in application code, PostgreSQL rules ensured every booking referenced a valid event and attendee, and cancelled bookings stayed recorded for history.",
      "The most rewarding part was writing the booking and cancellation logic: checking available seats before confirming a reservation, calculating ticket totals accurately on the server, and enforcing role checks so an organizer could not book their own event. Testing edge cases taught me why validation and status codes matter.",
      "Building EventHive end-to-end gave me real clarity on relational modeling and confirmed that backend engineering and database-driven systems are the direction I want to grow in next.",
    ],
    takeaways: [
      "Schema design first makes Express route logic much cleaner and safer.",
      "Relational constraints prevent invalid states at the database level.",
      "Writing SQL queries directly strengthened my understanding of joins and aggregations.",
    ],
  },
];
