import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";
import AnimatedStat from "./AnimatedStat";
import { site } from "../data/site";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-40">
      {/* Soft brass glow + faint board grid, purely decorative */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden
        style={{
          background:
            "radial-gradient(60% 50% at 80% 0%, rgba(184,150,90,0.10), transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute right-[-10%] top-10 -z-10 hidden h-[460px] w-[460px] rotate-12 opacity-[0.05] md:block"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(var(--color-ink) 1px, transparent 1px), linear-gradient(90deg, var(--color-ink) 1px, transparent 1px)",
          backgroundSize: "57px 57px",
        }}
      />

      <div className="container-px mx-auto grid max-w-6xl items-center gap-12 pb-16 md:grid-cols-[1.1fr_0.9fr] md:pb-24">
        {/* Left — copy */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-ivory/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-muted"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brass" />
            FIDE Rated Coach for Competitive Players
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 font-display text-[2.7rem] font-medium leading-[1.05] tracking-tight text-ink sm:text-6xl"
          >
            Break through your{" "}
            <span className="relative whitespace-nowrap text-forest">
              chess plateau
              <svg
                viewBox="0 0 300 12"
                className="absolute -bottom-1 left-0 w-full text-brass"
                fill="none"
                aria-hidden
              >
                <path
                  d="M2 9C70 3 230 3 298 7"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft"
          >
            Personal coaching for juniors and adults. Built around your games,
            your goals, and the one idea holding you back. Real rating gains,
            real tournament wins.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <WhatsAppButton />
            <a
              href="#results"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-[0.95rem] font-semibold text-forest transition-colors hover:text-brass"
            >
              See student results
              <ArrowDown className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        {/* Right — portrait placeholder (swap with your photo) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          {/* Photo — same card language as the rest of the site, with a subtle
              forest wash so the image tones blend into the brand palette */}
          <div className="aspect-[4/5] overflow-hidden rounded-[1.5rem] shadow-[0_18px_45px_-28px_rgba(22,20,15,0.35)] ring-[3px] ring-forest">
            <img
              src="/Profile.jpg"
              alt="Coach Dibya"
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
          {/* Floating rating card — forest green with a gold number (green dominant, gold accent) */}
          <div className="absolute -bottom-5 -left-5 rounded-2xl bg-forest px-5 py-3 shadow-[0_18px_42px_-16px_rgba(27,58,47,0.5)]">
            <p className="font-display text-2xl font-medium text-brass-light">2000+</p>
            <p className="text-xs font-medium uppercase tracking-wider text-ivory/70">FIDE Rating</p>
          </div>
        </motion.div>
      </div>

      {/* Stats band */}
      <div className="border-y border-line bg-ivory-deep/50">
        <dl className="container-px mx-auto grid max-w-6xl grid-cols-2 divide-x divide-line md:grid-cols-4">
          {site.stats.map((s) => (
            <div key={s.label} className="px-4 py-7 text-center md:py-9">
              <dt className="font-display text-3xl font-medium text-forest md:text-4xl">
                <AnimatedStat value={s.value} label={s.label} />
              </dt>
              <dd className="mt-1 text-xs font-medium uppercase tracking-wider text-muted md:text-sm">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
