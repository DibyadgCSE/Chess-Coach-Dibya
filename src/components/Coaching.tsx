import { coachingTracks } from "../data/content";

const number = (i: number) => String(i + 1).padStart(2, "0");
const LABEL = "text-[0.8125rem] font-medium uppercase leading-5 tracking-[0.06em] tabular-nums text-muted";

/** The programs as numbered rows. The whole row is the link, through the stretched ::after. */
export default function Coaching({ onChoose }: { onChoose: (program: string) => void }) {
  return (
    <section id="programs" className="bg-square/50 py-16 md:py-28">
      <div className="wrap">
        <p className={LABEL}>Coaching programs / 01–{number(coachingTracks.length - 1)}</p>
        <h2 className="heading mt-3">Find your path to better chess</h2>
        <p className="mt-4 max-w-[38rem] text-lg leading-7 text-ink-soft">
          Personalized one-to-one coaching designed around your playing strength, ambitions, and real
          games.
        </p>

        <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10 md:mt-12">
          {coachingTracks.map((track, i) => (
            <li
              key={track.title}
              className="group relative isolate grid gap-4 py-8 before:absolute before:inset-y-0 before:-inset-x-3 before:-z-10 before:bg-square before:opacity-0 before:transition-opacity before:duration-[220ms] hover:before:opacity-100 active:before:opacity-100 md:before:-inset-x-6 lg:grid-cols-[1fr_1.5fr_auto] lg:items-center lg:gap-12 lg:py-10"
            >
              <div>
                <p className={`${LABEL} transition-colors duration-[220ms] group-hover:text-ink`}>
                  {number(i)} / {track.label}
                </p>
                <h3 className="mt-2 font-display text-[1.75rem] font-medium leading-9">{track.title}</h3>
                <p className="text-[0.9375rem] leading-6 text-ink-soft">{track.forWhom}</p>
              </div>
              <div>
                <p className="max-w-[34rem] text-lg leading-7">{track.description}</p>
                <p className="mt-2 text-[0.9375rem] leading-6 text-ink-soft">
                  {track.points.map((p, n) => (
                    <span key={p}>
                      <span className="whitespace-nowrap">
                        {p}
                        {n < track.points.length - 1 && <span className="ml-1.5 mr-0.5">·</span>}
                      </span>{" "}
                    </span>
                  ))}
                </p>
              </div>
              <a
                href="#contact"
                onClick={() => onChoose(track.title)}
                aria-label={`Explore program: ${track.title}`}
                className="inline-flex items-center gap-2 justify-self-start font-medium text-board after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-board"
              >
                Explore program
                <svg
                  viewBox="0 0 16 16"
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-[220ms] group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 12 12 4M5.500 4H12v6.500" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
