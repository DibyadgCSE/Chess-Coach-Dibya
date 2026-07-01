# ♟️ Chess Coach Dibya

A premium, minimal, single-page personal brand and landing site for a chess coach — built with **Vite + React + TypeScript + Tailwind CSS v4** and subtle **Framer Motion** animations. Fully static, no backend: every contact action routes through a WhatsApp deep link.

Live sections: Hero → About → Student Success → Testimonials → Coaching Tracks → Final CTA → Footer, plus a floating mobile WhatsApp button.

## Tech stack

| Layer | Choice |
|---|---|
| Build tool | [Vite](https://vitejs.dev/) 6 |
| UI | [React](https://react.dev/) 18 + TypeScript 5 |
| Styling | [Tailwind CSS](https://tailwindcss.com/) v4 (via `@tailwindcss/vite`) |
| Animation | [Framer Motion](https://www.framer.com/motion/) |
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
│   ├── About.tsx
│   ├── StudentSuccess.tsx
│   ├── Testimonials.tsx
│   ├── Coaching.tsx
│   ├── FinalCTA.tsx
│   ├── Footer.tsx
│   ├── WhatsAppButton.tsx
│   ├── AnimatedStat.tsx      # Count-up stat animation
│   ├── Reveal.tsx            # Scroll-in-view animation wrapper
│   └── Logo.tsx
└── data/
    ├── site.ts                # Contact info, socials, headline stats
    ├── content.ts             # About bio, credentials, coaching tracks
    ├── students.ts            # Rating gains + tournament results
    └── testimonials.ts        # Student & parent testimonials
```

## Where to edit your content (no component code needed)

| What | File |
|---|---|
| Your WhatsApp number, email, socials, hero stats | `src/data/site.ts` |
| Student rating gains + tournament results | `src/data/students.ts` |
| Testimonials (students & parents) | `src/data/testimonials.ts` |
| About bio, credentials, coaching tracks | `src/data/content.ts` |

> **Important:** set your real WhatsApp number in `src/data/site.ts` (`whatsappNumber`, full international format, digits only — e.g. `919876543210`).

## Adding photos

Drop images into the `public/` folder and reference them by path:

- **Hero portrait:** in `src/components/Hero.tsx`, replace the placeholder block with the commented `<img>` line.
- **About photo:** same pattern in `src/components/About.tsx`.
- **Student photos / gallery:** add to the `photo` fields in `students.ts` and wire the gallery grid in `StudentSuccess.tsx`.

Use `loading="lazy"` on all below-the-fold images to keep the page fast.

> Privacy: for students who are minors, prefer first-name + last initial and only include photos with parental consent.

## Design system

Colors and fonts are defined once in `src/index.css` under `@theme`:
- **Canvas:** warm ivory · **Brand:** deep tournament green · **Accent:** brass/gold
- **Fonts:** Fraunces (display serif) + Manrope (body), loaded in `index.html`

