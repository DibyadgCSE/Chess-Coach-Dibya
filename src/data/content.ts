/**
 * Editorial content: credentials, about narrative, and coaching tracks.
 */

export interface Credential {
  label: string;
  detail: string;
}

// FIDE numbers are from ratings.fide.com, December 2026. The rank is among active players.
// FIDE updates its list monthly, so check these from time to time.
export const credentials: Credential[] = [
  { label: "Years of coaching experience", detail: "5+" },
  { label: "Students mentored", detail: "130+" },
  { label: "Student tournament podiums", detail: "75+" },
  { label: "FIDE classical rating", detail: "2081" },
  { label: "National ranking, Bangladesh", detail: "#33" },
];

/** The "How it works" timeline. */
export const coachingSteps = [
  {
    when: "To begin",
    title: "Study your games",
    text: "I go through your recent games to find what is costing you points, and build the plan from there.",
  },
  {
    when: "Through the month",
    title: "Lessons and homework",
    text: "Both are set to the player's level and the way they learn, then adjusted as they improve.",
  },
  {
    when: "Before a tournament",
    title: "Prepare to play",
    text: "We go over openings and get ready for the games that matter, so you sit down focused.",
  },
  {
    when: "After a tournament",
    title: "Review every game",
    text: "We work through the mistakes step by step. What we find sets the next month's lessons.",
  },
];

export const about = {
  heading: "A competitive player who coaches from experience",
  // Wrap phrases in **double asterisks** to render them bold (see About.tsx).
  paragraphs: [
    "I'm Dibya, a FIDE-rated chess player with a peak classical rating of **2081** and years of competitive tournament experience. Throughout my journey, I finished as the **Under-18 National Runner-up**, became a **divisional and district champion**, and qualified for numerous national championships. Along the way, I had the opportunity to face and defeat many titled players, experiences that shaped my understanding of competitive chess.",
    "Behind those achievements were countless hours of preparation, difficult losses, rating plateaus, and lessons that no book could teach. Competing at a high level gave me a practical understanding of what it took to improve and perform under pressure.",
    "Today, I bring those experiences into my coaching. My goal is to help ambitious players avoid common mistakes, train with purpose, and develop the understanding and confidence needed to succeed in competitive chess.",
  ],
};

export interface CoachingTrack {
  /** One word shown beside the number. */
  label: string;
  title: string;
  forWhom: string;
  description: string;
  points: string[];
}

export const coachingTracks: CoachingTrack[] = [
  {
    label: "Competitive",
    title: "Tournament Prep",
    forWhom: "Juniors & club players",
    description: "Prepare for the games that matter with a personalized competitive training plan.",
    points: ["Opening repertoire", "Calculation", "Endgames", "Tournament preparation"],
  },
  {
    label: "Foundations",
    title: "Beginner Foundations",
    forWhom: "New & developing players",
    description:
      "Develop the fundamentals, tactical awareness, and thinking habits to become a confident player.",
    points: ["Tactics", "Opening principles", "Basic endgames", "Decision-making"],
  },
  {
    label: "Improvement",
    title: "Adult Improver",
    forWhom: "Returning & ambitious adults",
    description:
      "Identify what's holding you back and follow a focused improvement plan that fits your schedule.",
    points: ["Game analysis", "Study planning", "Rating goals", "Progress tracking"],
  },
];
