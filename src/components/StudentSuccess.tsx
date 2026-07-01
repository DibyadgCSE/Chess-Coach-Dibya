import { TrendingUp, Trophy, Quote } from "lucide-react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { students, tournaments, type Student } from "../data/students";

function gain(s: Student) {
  return s.ratingAfter - s.ratingBefore;
}

function RatingCard({ s, index }: { s: Student; index: number }) {
  // Bar widths relative to a 2200 ceiling for a clean visual.
  const ceil = 2200;
  const beforeW = Math.min(100, (s.ratingBefore / ceil) * 100);
  const afterW = Math.min(100, (s.ratingAfter / ceil) * 100);

  return (
    <Reveal delay={(index % 3) * 0.06}>
      <div className="group h-full rounded-2xl border border-line bg-ivory p-6 transition-all duration-300 hover:border-brass/50 hover:shadow-[0_24px_60px_-32px_rgba(22,20,15,0.4)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-medium text-ink">{s.name}</h3>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              {s.ratingSystem}
              {s.age ? ` · Age ${s.age}` : ""}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-forest/8 px-2.5 py-1 text-sm font-bold text-forest">
            <TrendingUp className="h-3.5 w-3.5" />+{gain(s)}
          </span>
        </div>

        {/* Before / after bars */}
        <div className="mt-5 space-y-2.5">
          <div className="flex items-center gap-3 text-sm">
            <span className="w-10 shrink-0 text-muted">Before</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-ivory-deep">
              <div className="h-full rounded-full bg-muted/40" style={{ width: `${beforeW}%` }} />
            </div>
            <span className="w-12 shrink-0 text-right tabular-nums text-ink-soft">
              {s.ratingBefore}
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="w-10 shrink-0 text-forest">After</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-ivory-deep">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-forest to-brass"
                initial={{ width: 0 }}
                whileInView={{ width: `${afterW}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <span className="w-12 shrink-0 text-right font-semibold tabular-nums text-forest">
              {s.ratingAfter}
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <p className="text-sm text-ink-soft">{s.highlight}</p>
          <span className="shrink-0 pl-3 text-xs font-medium text-muted">{s.timeframe}</span>
        </div>
      </div>
    </Reveal>
  );
}

export default function StudentSuccess() {
  const featured = students.find((s) => s.featured);
  const rest = students.filter((s) => !s.featured);

  return (
    <section
      id="results"
      className="scroll-mt-24 border-y border-line bg-ivory-deep/40 py-24 md:py-32"
    >
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
              Student Success
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-ink md:text-[2.6rem]">
              The results speak for themselves.
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              Real students, real rating jumps, real trophies — here's what focused
              coaching looks like over time.
            </p>
          </div>
        </Reveal>

        {/* Featured transformation */}
        {featured && (
          <Reveal>
            <div className="mt-14 overflow-hidden rounded-[1.75rem] border border-line bg-gradient-to-br from-forest to-forest-deep text-ivory">
              <div className="grid items-center gap-8 p-8 md:grid-cols-2 md:p-12">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-brass/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brass-light">
                    <Quote className="h-3.5 w-3.5" /> Featured story
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-medium md:text-3xl">
                    {featured.name} — from {featured.ratingBefore} to{" "}
                    <span className="text-brass-light">{featured.ratingAfter}</span>
                  </h3>
                  <p className="mt-3 text-ivory/75">
                    {featured.highlight} · in just {featured.timeframe}.
                  </p>
                </div>
                <div className="flex items-end justify-center gap-3 sm:gap-6 md:justify-end">
                  <div className="text-center">
                    <p className="font-display text-3xl font-medium text-ivory/50 sm:text-5xl">
                      {featured.ratingBefore}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-ivory/50">Before</p>
                  </div>
                  <TrendingUp className="mb-4 h-5 w-5 shrink-0 text-brass-light sm:mb-6 sm:h-8 sm:w-8" />
                  <div className="text-center">
                    <p className="font-display text-4xl font-medium text-brass-light sm:text-6xl">
                      {featured.ratingAfter}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-ivory/70">After</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Rating improvement grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((s, i) => (
            <RatingCard key={s.name} s={s} index={i} />
          ))}
        </div>

        {/* Tournament results */}
        <Reveal>
          <div className="mt-16 flex items-center gap-3">
            <Trophy className="h-5 w-5 text-brass" />
            <h3 className="font-display text-2xl font-medium text-ink">Tournament honours</h3>
          </div>
        </Reveal>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tournaments.map((t, i) => (
            <Reveal key={`${t.student}-${t.event}`} delay={(i % 3) * 0.05}>
              <div className="flex items-center justify-between gap-4 rounded-xl border border-line bg-ivory px-5 py-4">
                <div>
                  <p className="font-medium text-ink">{t.event}</p>
                  <p className="text-sm text-muted">
                    {t.student} · {t.year}
                  </p>
                </div>
                <span className="shrink-0 text-sm font-semibold text-forest">{t.result}</span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Gallery */}
        <Reveal>
          <div className="mt-16">
            <h3 className="font-display text-2xl font-medium text-ink">Champions in the Making</h3>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { src: "/prize_taking_1.jpeg", pos: "object-center" },
                { src: "/prize_taking_2.jpeg", pos: "object-top" },
                { src: "/prize_taking_3.jpeg", pos: "object-center" },
              ].map(({ src, pos }, i) => (
                <Reveal key={src} delay={i * 0.1}>
                  <div className="group overflow-hidden rounded-2xl border border-line bg-ivory-deep shadow-[0_18px_45px_-30px_rgba(22,20,15,0.35)]">
                    <img
                      src={src}
                      alt={`Student prize ceremony ${i + 1}`}
                      className={`aspect-[3/4] h-full w-full object-cover ${pos} transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105`}
                      loading="lazy"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
