import { Check } from "lucide-react";
import Reveal from "./Reveal";
import WhatsAppButton from "./WhatsAppButton";
import { coachingTracks } from "../data/content";

export default function Coaching() {
  return (
    <section
      id="coaching"
      className="scroll-mt-24 border-y border-line bg-ivory-deep/40 py-24 md:py-32"
    >
      <div className="container-px mx-auto max-w-6xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
              How we work together
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-ink md:text-[2.6rem]">
              A path for every player.
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              One-to-one online or in person. Pick the track that fits where you
              are — we'll shape it around your real games.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {coachingTracks.map((track, i) => (
            <Reveal key={track.title} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-line bg-ivory p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brass/50 hover:shadow-[0_24px_60px_-32px_rgba(22,20,15,0.4)]">
                <p className="text-xs font-semibold uppercase tracking-wider text-brass">
                  {track.forWhom}
                </p>
                <h3 className="mt-3 font-display text-xl font-medium text-ink">{track.title}</h3>
                <p className="mt-3 text-ink-soft">{track.description}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {track.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-ink-soft">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                      {p}
                    </li>
                  ))}
                </ul>
                <WhatsAppButton
                  variant="outline"
                  label="Enquire about this track"
                  message={`Hi Dibya, I'm interested in the "${track.title}" coaching track.`}
                  className="mt-7 w-full text-sm"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
