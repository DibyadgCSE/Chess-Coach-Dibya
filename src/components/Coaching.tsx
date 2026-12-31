import { coachingTracks, type CoachingTrack } from "../data/content";

function Program({ t, lead = false, onChoose }: { t: CoachingTrack; lead?: boolean; onChoose: (p: string) => void }) {
  return (
    <li className={`flex flex-col rounded-xl bg-paper p-6 ${lead ? "lg:row-span-2 lg:p-10" : "lg:p-8"}`}>
      <p className="text-[0.9375rem] leading-6 text-muted">{t.forWhom}</p>
      <h3 className={`mt-1 font-medium ${lead ? "text-2xl leading-8 lg:text-4xl lg:leading-[2.75rem]" : "text-2xl leading-8"}`}>{t.title}</h3>
      <p className={`mt-3 text-soft ${lead ? "leading-6 lg:text-xl lg:leading-8" : "leading-6"}`}>{t.description}</p>
      <ul className={`mt-4 leading-6 ${lead ? "lg:mt-8 lg:divide-y lg:divide-ink/10 lg:border-y lg:border-ink/10 lg:text-lg lg:*:py-5" : "text-[0.9375rem]"}`}>
        {t.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <div className="mt-6 lg:mt-auto lg:pt-6">
        <a
          href="#contact"
          onClick={() => onChoose(t.title)}
          aria-label={`Apply for ${t.title}`}
          className={`btn ${lead ? "bg-pen text-white hover:bg-pen-dark" : "border border-ink/30 hover:bg-tint"}`}
        >
          Apply for this
        </a>
      </div>
    </li>
  );
}

export default function Coaching({ onChoose }: { onChoose: (program: string) => void }) {
  return (
    <section id="programs" className="band bg-tint">
      <div className="wrap">
        <h2 className="heading">Three programs, all one-to-one and online</h2>
        <p className="mt-4 max-w-[38rem] text-lg leading-7 text-soft">
          Pick the closest fit and I'll shape it around your real games.
        </p>
        <ul className="mt-10 grid gap-4 lg:grid-cols-[1.15fr_1fr]">
          {coachingTracks.map((t, i) => (
            <Program key={t.title} t={t} lead={i === 0} onChoose={onChoose} />
          ))}
        </ul>
      </div>
    </section>
  );
}
