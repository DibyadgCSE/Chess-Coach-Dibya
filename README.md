# ♟️ Chess Coach Dibya

A premium, minimal, single-page personal brand and landing site for a chess coach — built with **Vite + React + TypeScript + Tailwind CSS v4** with no animation library. Fully static, no backend: the contact form writes a message and opens it in the visitor's email app or WhatsApp.

Live sections: Hero → Results → How it works → Reviews → Programs → About → Contact → Footer.

## Tech stack

| Layer | Choice |
|---|---|
| Build tool | [Vite](https://vitejs.dev/) 6 |
| UI | [React](https://react.dev/) 18 + TypeScript 5 |
| Styling | [Tailwind CSS](https://tailwindcss.com/) v4 (via `@tailwindcss/vite`) |
| Icons | [lucide-react](https://lucide.dev/) |

## Getting started

```bash
npm install      # first time only
npm run dev      # local dev at http://localhost:5173
npm run build    # type-check + production build into /dist
npm run preview  # preview the production build locally
```

## Project structure

```
src/
├── App.tsx                  # Page composition — renders all sections in order
├── main.tsx                 # React entry point
├── index.css                # Tailwind v4 @theme — colors, fonts, design tokens
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Position.tsx          # The solvable position in the hero
│   ├── About.tsx
│   ├── Results.tsx           # Rating chart, tournament results, photos
│   ├── Testimonials.tsx
│   ├── Coaching.tsx
│   ├── Contact.tsx           # Form that opens email or WhatsApp
│   ├── Footer.tsx
│   ├── HowItWorks.tsx        # The tournament-cycle timeline
│   └── Wordmark.tsx          # The name as plain text (no logo)
└── data/
    ├── site.ts                # Contact info, socials
    ├── content.ts             # About bio, credentials, timeline, programs
    ├── students.ts            # Rating gains + tournament results
    └── testimonials.ts        # Student & parent testimonials
```

## Where to edit your content (no component code needed)

| What | File |
|---|---|
| Your WhatsApp number, email, socials | `src/data/site.ts` |
| Student rating gains + tournament results | `src/data/students.ts` |
| Testimonials (students & parents) | `src/data/testimonials.ts` |
| About bio, credentials, timeline, programs | `src/data/content.ts` |

> **Important:** set your real WhatsApp number in `src/data/site.ts` (`whatsappNumber`, full international format, digits only — e.g. `919876543210`).

## Adding photos

Drop images into the `public/` folder and reference them by path:

- **Hero photo:** `public/dibya-at-the-board.webp` (used in `Hero.tsx`, preloaded in `index.html`)
- **About photo:** `public/dibya-with-trophies.webp`
- **Prize photos:** the `photos` list in `Results.tsx`

Use `loading="lazy"` on all below-the-fold images to keep the page fast.

> Privacy: for students who are minors, prefer first-name + last initial and only include photos with parental consent.

## Design system

Colors and fonts are defined once in `src/index.css` under `@theme`:
- **Idea:** the tournament scoresheet, its yellow carbon copy and a blue pen
- **Accent:** pen blue, for the main action and the leading result
- **Fonts:** Schibsted Grotesk, with Nanum Pen Script only for moves on the scoresheet

The hero position is in `Position.tsx`. Its legal moves are written in by hand, so changing the position means updating them too. The featured climb in `Results.tsx` covers US Chess 1200 to 2000.

Chess pieces by Colin M.L. Burnett, BSD license.
