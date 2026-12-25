import { coachingTracks } from "../data/content";

export default function Coaching({ onChoose }: { onChoose: (program: string) => void }) {
  return (
    <section id="programs" className="py-20 md:py-28">
      <div className="wrap">
        <h2 className="heading">Three ways to work together</h2>
        <p className="mt-4 max-w-[38rem] text-lg leading-7 text-ink-soft">
          All lessons are one-to-one, online or in person. Pick the closest fit and we'll shape it
          around your real games.
        </p>

        <ul className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {coachingTracks.map((track) => (
            <li key={track.title} className="grid gap-6 py-10 lg:grid-cols-[1fr_1.7fr_auto] lg:gap-12">
              <div>
                <h3 className="font-display text-2xl font-medium leading-8">{track.title}</h3>
                <p className="mt-1 text-[0.9375rem] leading-6 text-muted">{track.forWhom}</p>
              </div>
              <div>
                <p className="max-w-[36rem] text-lg leading-7">{track.description}</p>
                <ul className="mt-4 space-y-1 text-[0.9375rem] leading-6 text-ink-soft">
                  {track.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <a
                href="#contact"
                onClick={() => onChoose(track.title)}
                aria-label={`Ask about ${track.title}`}
                className="btn self-start justify-self-start border border-ink/25 hover:bg-square"
              >
                Ask about this
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
