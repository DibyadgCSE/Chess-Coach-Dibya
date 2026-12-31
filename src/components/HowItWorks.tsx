import { coachingSteps } from "../data/content";

/** One tournament cycle, drawn as a line of moves: across on desktop, down on phones. */
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="on-forest bg-forest py-16 text-chalk md:py-28">
      <div className="wrap">
        <h2 className="heading max-w-[22ch]">Coaching that follows your tournament calendar</h2>
        <p className="mt-4 max-w-[38rem] text-lg leading-7 text-chalk-soft">
          Improvement comes from repeating this cycle over months, so I work with players who are
          ready to keep going.
        </p>

        <ol className="mt-12 lg:grid lg:grid-cols-4 lg:gap-x-8">
          {coachingSteps.map((step) => (
            <li key={step.title} className="group relative pb-10 pl-8 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-9">
              <span
                aria-hidden
                className="absolute bottom-0 left-[5px] top-2 w-0.5 bg-gold/40 lg:-right-8 lg:bottom-auto lg:left-0 lg:top-[5px] lg:h-0.5 lg:w-auto lg:group-last:right-0"
              />
              <span aria-hidden className="absolute left-0 top-2 h-3 w-3 rounded-full bg-gold lg:top-0" />
              <p className="text-[0.9375rem] leading-6 text-gold-light">{step.when}</p>
              <h3 className="mt-1 font-display text-2xl font-medium leading-8 lg:text-xl">{step.title}</h3>
              <p className="mt-2 max-w-[34rem] leading-6 text-chalk-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
