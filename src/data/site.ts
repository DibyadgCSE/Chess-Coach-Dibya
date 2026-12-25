/**
 * Global site configuration.
 * Edit these values to update contact details, headline stats, and links.
 */
export const site = {
  coachName: "Dibya",
  brand: "Chess Coach Dibya",

  // WhatsApp — put your number in full international format, digits only (no +, spaces, or dashes).
  // Example: India +91 98765 43210  ->  "919876543210"
  whatsappNumber: "8801974863200",
  whatsappMessage: "Hi Dibya, I'm interested in chess coaching. Could you tell me more?",

  email: "chessrhythmofficial@gmail.com",

  socials: {
    chesscom: "https://www.chess.com/member/chessrhythmofficial",
    lichess: "https://lichess.org/@/chessrhythmofficial",
    youtube: "https://youtube.com/@chessrhythmacademy",
    instagram: "https://instagram.com/chesscoachdibya",
  },

  // Headline stats shown in the hero / success banner.
  stats: [
    { value: "10+", label: "years of experience" },
    { value: "150+", label: "students mentored" },
    { value: "4,800+", label: "rating points gained" },
    { value: "60+", label: "tournament podiums" },
  ],
} as const;

/** Builds a wa.me deep link with a pre-filled message. */
export function whatsappLink(message: string = site.whatsappMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Builds a mailto link with a pre-filled subject and message. */
export function emailLink(message: string): string {
  return `mailto:${site.email}?subject=${encodeURIComponent("Chess coaching")}&body=${encodeURIComponent(message)}`;
}
