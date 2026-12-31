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
  { label: "FIDE classical, my peak", detail: "2081" },
  { label: "Chess.com rapid, my peak", detail: "2506" },
  { label: "in Bangladesh, FIDE Dec 2026", detail: "No. 33" },
  { label: "playing chess", detail: "10+ years" },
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
    "I'm Dibya, a FIDE-rated player with a peak classical rating of **2081** and more than 10 years of chess behind me. Throughout my journey, I finished as the **Under-18 National Runner-up**, became a **divisional and district champion**, and qualified for numerous national championships. Along the way, I had the opportunity to face and defeat many titled players, experiences that shaped my understanding of competitive chess.",
    "Behind those achievements were countless hours of preparation, difficult losses, rating plateaus, and lessons that no book could teach. Competing at a high level gave me a practical understanding of what it took to improve and perform under pressure.",
    "Today, I bring those experiences into my coaching, which I have done one-to-one for more than two years. My goal is to help ambitious players avoid common mistakes, train with purpose, and develop the understanding and confidence needed to succeed in competitive chess.",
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
    title: "Tournament Prep",
    forWhom: "Competitive juniors & club players",
    description:
      "A targeted plan to win games that matter with an opening repertoire, calculation, and competition mindset.",
    points: ["Personal opening repertoire", "Calculation & endgame technique", "Pre-event game prep"],
  },
  {
    title: "Beginner Foundations",
    forWhom: "New & developing players",
    description:
      "Build a rock-solid base with tactics, basic endgames, and the thinking habits that prevent blunders.",
    points: ["Core tactical patterns", "Opening principles, not memorization", "Healthy thinking routine"],
  },
  {
    title: "Adult Improver",
    forWhom: "Returning & ambitious adults",
    description:
      "Break long-standing plateaus with a focused, time-efficient plan built around your real games.",
    points: ["Game-based diagnosis", "Time-smart study plan", "Realistic rating roadmap"],
  },
];
