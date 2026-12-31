import Position from "./Position";
import { credentials } from "../data/content";

export default function Hero() {
  return (
    <>
      <section id="top" className="bg-copy pt-16">
        <div className="wrap grid gap-12 py-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16 lg:py-14">
          <div>
            <h1 className="max-w-[13ch] text-[2.75rem] font-medium leading-[1.04] tracking-[-0.025em] sm:text-6xl xl:text-[4.25rem]">
              Chess coaching built from your child’s own games
            </h1>
            <p className="mt-6 max-w-[31rem] text-lg leading-7 text-soft">
              Ongoing one-to-one lessons online for US tournament juniors, and for adults who want to
              improve.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="btn bg-pen text-white hover:bg-pen-dark">
                Apply for coaching
              </a>
              <a href="#results" className="btn border border-ink/40 hover:bg-white/50">
                See student results
              </a>
            </div>
          </div>
          <Position />
        </div>
      </section>
      <dl className="wrap grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
        {credentials.map((c) => (
          <div key={c.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-sm leading-5 text-muted">{c.label}</dt>
            <dd className="text-2xl font-medium leading-8 tabular-nums">{c.detail}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
