/**
 * Global site configuration.
 * Edit these values to update contact details and links.
 */
export const site = {
  coachName: "Dibya",
  brand: "Chess Coach Dibya",

  // WhatsApp — put your number in full international format, digits only (no +, spaces, or dashes).
  // Example: India +91 98765 43210  ->  "919876543210"
  whatsappNumber: "8801974863200",
  whatsappMessage: "Hi Dibya, I'm interested in chess coaching. Could you tell me more?",

  email: "chesscoachdibya@gmail.com",

  socials: {
    chesscom: "https://www.chess.com/member/chessrhythmofficial",
    lichess: "https://lichess.org/@/chessrhythmofficial",
    youtube: "https://www.youtube.com/@chesscoachdibya",
    instagram: "https://instagram.com/chesscoachdibya",
    facebook: "https://www.facebook.com/profile.php?id=61562512430422",
  },
} as const;

/** Builds a wa.me deep link with a pre-filled message. */
export function whatsappLink(message: string = site.whatsappMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Builds a mailto link with a pre-filled subject and message. */
export function emailLink(message: string, subject = "Chess coaching"): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}
