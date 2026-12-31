import { coachingSteps } from "../data/content";

/** The coaching cycle, set out like the numbered lines of a scoresheet. */
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="band bg-tint">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div>
          <h2 className="heading">Coaching that follows the tournament calendar</h2>
          <p className="mt-4 max-w-[34rem] text-lg leading-7 text-soft">
            Improvement comes from repeating this cycle over months, so I work with players who are
            ready to keep going.
          </p>
          <img
            src="/dibya-at-the-board.webp"
            alt="Dibya studying the position during a game"
            width={990}
            height={995}
            loading="lazy"
            className="mt-8 aspect-[4/3] w-full rounded-lg object-cover object-[50%_20%]"
          />
        </div>
        <ol className="self-end border-t-2 border-ink">
          {coachingSteps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[2rem_1fr] border-b border-ink/25 py-6 sm:grid-cols-[3rem_1fr] lg:py-7">
              <span aria-hidden className="text-lg leading-7 tabular-nums text-muted">{i + 1}</span>
              <div>
                <p className="text-[0.9375rem] leading-6 text-pen">{s.when}</p>
                <h3 className="text-xl font-medium leading-7">{s.title}</h3>
                <p className="mt-1 max-w-[34rem] leading-6 text-soft">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
