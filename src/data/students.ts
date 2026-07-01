/**
 * Student success data — rating improvements + tournament results.
 * Add a new object here whenever a student improves or wins. No component edits needed.
 *
 * Privacy: for minors, prefer first-name + last initial, and only include a photo with consent.
 */
export interface Student {
  name: string;
  age?: number;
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
    name: "Chauncey R",
    age: 14,
    ratingBefore: 1326,
    ratingAfter: 1912,
    ratingSystem: "USCF",
    timeframe: "2 Years",
    highlight: "Multiple Times USCF Tournament Champion",
    featured: true,
  },
  {
    name: "Ayush Ajanth",
    age: 12,
    ratingBefore: 1115,
    ratingAfter: 1322,
    ratingSystem: "USCF",
    timeframe: "7 Months",
    highlight: "National K-6 U800 Champion",
  },
  {
    name: "Anindya Rrick Digbijoy",
    age: 12,
    ratingBefore: 1773,
    ratingAfter: 1906,
    ratingSystem: "FIDE",
    timeframe: "10 Months",
    highlight: "Under-12 National 3rd Place",
  },
  {
    name: "Jacob Hanna",
    age: 28,
    ratingBefore: 1850,
    ratingAfter: 2032,
    ratingSystem: "Chess.com",
    timeframe: "2 Months",
    highlight: "Broke 2000 Rating Barrier",
  },
  {
    name: "Sebastian K.",
    age: 9,
    ratingBefore: 745,
    ratingAfter: 877,
    ratingSystem: "USCF",
    timeframe: "3 Months",
    highlight: "First Tournament Win",
  },
  {
    name: "Agata Shymanski",
    age: 35,
    ratingBefore: 550,
    ratingAfter: 1050,
    ratingSystem: "Chess.com",
    timeframe: "3 Months",
    highlight: "Rapid Rating Doubled",
  },

];

export interface Tournament {
  student: string;
  event: string;
  result: string;
  year: number;
}


export const tournaments: Tournament[] = [

  { student: "Ayush A.", event: " Regional U-1300 Open", result: "🥇 1st place", year: 2026 },
  { student: "Anindya R. D.", event: "National U-12", result: " 🥉 3rd Place", year: 2025 },
  { student: "Chauncey R", event: "Texas Tuesday Night Swiss", result: "🥇 1st place", year: 2026 },
  { student: "Sebastian K.", event: "K-800 Championship ", result: " 🥈 2nd Place", year: 2025 },
  { student: "Chauncey R", event: "US Chess MSA Round Robin", result: "🥇 1st place", year: 2025 },
  { student: "Jacob H.", event: "City Club Championship", result: "🥇 1st place", year: 2026 },


];
