/**
 * Editorial content: credentials, about narrative, and coaching tracks.
 */

export interface Credential {
  label: string;
  detail: string;
}

export const credentials: Credential[] = [
  { label: "FIDE Rating", detail: "2000+" },
  { label: "Experience", detail: "10+ Years" },
  { label: "Country Rank", detail: "52" },
  { label: "Championships", detail: "7+" },
];

export const about = {
  eyebrow: "About Dibya",
  heading: "A competitive player who coaches from experience.",
  // Wrap phrases in **double asterisks** to render them bold (see About.tsx).
  paragraphs: [
    "I'm Dibya, a 2000+ FIDE-rated chess player with years of competitive tournament experience. Throughout my journey, I finished as the **Under-18 National Runner-up**, became a **District Champion**, and qualified for numerous national championships. Along the way, I had the opportunity to face and defeat many titled players, experiences that shaped my understanding of competitive chess.",
    "Behind those achievements were countless hours of preparation, difficult losses, rating plateaus, and lessons that no book could teach. Competing at a high level gave me a practical understanding of what it took to improve and perform under pressure.",
    "Today, I bring those experiences into my coaching. My goal is to help ambitious players avoid common mistakes, train with purpose, and develop the understanding and confidence needed to succeed in competitive chess.",
  ],
};

export interface CoachingTrack {
  title: string;
  forWhom: string;
  description: string;
  points: string[];
}

export const coachingTracks: CoachingTrack[] = [
  {
    title: "Beginner Foundations",
    forWhom: "New & developing players",
    description:
      "Build a rock-solid base with tactics, basic endgames, and the thinking habits that prevent blunders.",
    points: ["Core tactical patterns", "Opening principles, not memorization", "Healthy thinking routine"],
  },
  {
    title: "Tournament Prep",
    forWhom: "Competitive juniors & club players",
    description:
      "A targeted plan to win games that matter with an opening repertoire, calculation, and competition mindset.",
    points: ["Personal opening repertoire", "Calculation & endgame technique", "Pre-event game prep"],
  },
  {
    title: "Adult Improver",
    forWhom: "Returning & ambitious adults",
    description:
      "Break long-standing plateaus with a focused, time-efficient plan built around your real games.",
    points: ["Game based diagnosis", "Time smart study plan", "Realistic rating roadmap"],
  },
];
