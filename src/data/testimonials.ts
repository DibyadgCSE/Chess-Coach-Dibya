/**
 * Written testimonials from students and parents.
 * Mix both voices — parents matter for younger students, students for adult learners.
 */
export interface Testimonial {
  quote: string;
  /** Optional shorter version shown first. Copy whole sentences word for word from `quote`. */
  excerpt?: string;
  name: string;
  role: string;
  /** Which column the review appears in. */
  from: "parent" | "student";
  photo?: string;
}

export const testimonials: Testimonial[] = [

  {
    quote:
      "Dibya is an absolutely incredible chess coach! I came to him with an ELO of 550, and in just three months, he guided me all the way to 1000. What truly sets Dibya apart is his commitment to his students beyond our scheduled sessions. If you're looking for a patient, funny, dedicated, adjustable coach who will genuinely invest in your success, Dibya is the perfect choice.",
    name: "Agata S.",
    role: "Adult student, Chess.com 1050",
    from: "student",
  },


  {
    quote:
      "Coach Dibya is such an asset to learning and improving chess. My son began rated 1326 elo and has achieved a high of 1912. Lessons and homework are catered to his level and learning style, which is why he's shown so much growth. We look forward to continued success with Coach Dibya. Thank you!",
    name: "Mrs. R.",
    role: "Parent of Chauncey R., US Chess 1912",
    from: "parent",
  },

  {
    quote:
      "Dibya has been amazing to work with. I have gone through many coaches and he is the first coach to have a clear structured plan for me that makes me better at all aspects of the game. Since working with Dibya, I have broke past 2000 elo, which has been my goal for the past year. He has greatly improved my understanding of my two openings and he has helped me find huge positional strengths to take advantage of during my games. My rating has gone up over 150 points on my first month with Dibya.",
    excerpt:
      "I have gone through many coaches and he is the first coach to have a clear structured plan for me that makes me better at all aspects of the game. Since working with Dibya, I have broke past 2000 elo, which has been my goal for the past year.",
    name: "Jacob H.",
    role: "Adult student, Chess.com 2032 and US Chess 1632",
    from: "student",
  },

  {
    quote:
      "Over the past 8 months, Ayush has been training with Coach Dibya Das, and we have seen significant improvement—not just in his chess skills, but also in his confidence, discipline, and approach to the game.\n\nWhat truly sets Coach Dibya apart is how deeply he cares about his students. Even though he is based in Bangladesh, he often stays up late during Ayush's tournaments just to check on his results, offer encouragement, and discuss how things went. That level of dedication is rare and speaks volumes about his commitment.\n\nBefore important games, he takes the time to do last-minute preparation with Ayush, helping him feel confident and focused. After every tournament, he carefully analyzes each game, identifies mistakes, and works through them step by step so Ayush can learn from them and avoid repeating the same errors. His coaching is thoughtful, personalized, and always focused on long-term improvement.\n\nIf you are looking for a chess coach who is knowledgeable, patient, genuinely invested in his students' success, and goes above and beyond to support them, I highly recommend Coach Dibya Das. We are grateful for everything he has done for Ayush and look forward to seeing his continued growth under Coach Dibya's guidance. 🙏",
    excerpt:
      "Before important games, he takes the time to do last-minute preparation with Ayush, helping him feel confident and focused. After every tournament, he carefully analyzes each game, identifies mistakes, and works through them step by step so Ayush can learn from them and avoid repeating the same errors.",
    name: "Ayush's parent",
    role: "Parent of Ayush A.",
    from: "parent",
  },
];
