/**
 * Student success data — rating improvements + tournament results.
 * Add a new object here whenever a student improves or wins. No component edits needed.
 *
 * Privacy: use first name + last initial, leave out ages, and only include a photo with a parent's consent.
 */
export interface Student {
  name: string;
  ratingBefore: number;
  ratingAfter: number;
  ratingSystem: "FIDE" | "Chess.com" | "Lichess" | "USCF";
  timeframe: string;
  /** Optional headline achievement for this student. */
  highlight?: string;
  /** Optional path to a photo placed in /public, e.g. "/students/aarav.jpg". */
  photo?: string;
  /** Mark one student as the featured transformation story. */
  featured?: boolean;
}

export const students: Student[] = [
  {
    name: "Chauncey R.",
    ratingBefore: 1326,
    ratingAfter: 1912,
    ratingSystem: "USCF",
    timeframe: "2 Years",
    highlight: "Multiple-time US Chess tournament champion",
    featured: true,
  },
  {
    name: "Ayush A.",
    ratingBefore: 1115,
    ratingAfter: 1369,
    ratingSystem: "USCF",
    timeframe: "1 Year",
    highlight: "Regional U-1300 Open winner",
  },
  {
    name: "Anindya R. D.",
    ratingBefore: 1773,
    ratingAfter: 1906,
    ratingSystem: "FIDE",
    timeframe: "10 Months",
    highlight: "Under-12 National 3rd place",
  },
  {
    name: "Jacob H.",
    ratingBefore: 1850,
    ratingAfter: 2032,
    ratingSystem: "Chess.com",
    timeframe: "2 Months",
    highlight: "Broke the 2000 barrier",
  },
  {
    name: "Sebastian K.",
    ratingBefore: 745,
    ratingAfter: 877,
    ratingSystem: "USCF",
    timeframe: "3 Months",
    highlight: "First tournament podium",
  },
  {
    name: "Agata S.",
    ratingBefore: 550,
    ratingAfter: 1050,
    ratingSystem: "Chess.com",
    timeframe: "3 Months",
    highlight: "Nearly doubled rapid rating",
  },

];

export interface Tournament {
  student: string;
  event: string;
  result: string;
  /** Leave out if the year is not known. */
  year?: number;
}

/** Shown on the site in this order: strongest first. Add new results to the group they belong to. */
export const tournamentGroups: { title: string; results: Tournament[] }[] = [
  {
    title: "National results",
    results: [
      { student: "Ayush A.", event: "SuperNationals VIII, K-6 Under 800", result: "1st", year: 2025 },
      { student: "Anindya R. D.", event: "National U-12", result: "3rd", year: 2025 },
    ],
  },
  {
    title: "Tournament wins",
    results: [
      { student: "Chauncey R.", event: "Texas Tuesday Night Swiss", result: "1st", year: 2026 },
      { student: "Ayush A.", event: "Regional U-1300 Open", result: "1st", year: 2026 },
      { student: "Chauncey R.", event: "US Chess MSA Round Robin", result: "1st", year: 2025 },
      { student: "Jacob H.", event: "City Club Championship", result: "1st", year: 2026 },
    ],
  },
  {
    title: "More podiums",
    results: [
      { student: "Ayush A.", event: "NACC Scholastic Tournament", result: "2nd", year: 2026 },
      { student: "Sebastian K.", event: "K-800 Championship", result: "2nd", year: 2025 },
    ],
  },
];
