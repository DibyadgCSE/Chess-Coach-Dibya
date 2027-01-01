import { useEffect, useRef, useState } from "react";
import { coachingSteps } from "../data/content";
import { Pawn, Queen } from "./Pieces";

const LAST = coachingSteps.length - 1;
const WIDE = "(min-width: 1024px)";
const STEP_MS = 1000;

/**
 * One tournament cycle as a path. A pawn walks it and becomes a queen at the last step.
 * Desktop: plays once when it scrolls into view. Phones: advances as each step is reached.
 * Visitors can click a step to move the pawn there. With reduced motion it starts finished.
 */
export default function HowItWorks() {
  const path = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const timer = useRef(0);
  const [step, setStep] = useState(-1);
  const [place, setPlace] = useState({ line: "scaleY(0)", piece: "none" });

  // Work out where the lit line ends and where the pawn stands.
  useEffect(() => {
    const measure = () => {
      const box = path.current;
      const at = items.current[Math.max(step, 0)];
      if (!box || !at) return;
      const wide = matchMedia(WIDE).matches;
      const part = step < 0 ? 0 : step === LAST ? 1 : wide ? at.offsetLeft / box.clientWidth : (at.offsetTop + 4) / box.clientHeight;
      setPlace({
        line: wide ? `scaleX(${part})` : `scaleY(${part})`,
        piece: wide ? `translate(${at.offsetLeft - 16}px, -50px)` : `translate(0, ${at.offsetTop - 9}px)`,
      });
    };
    measure();
    const resize = new ResizeObserver(measure);
    if (path.current) resize.observe(path.current);
    return () => resize.disconnect();
  }, [step]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(LAST);
      return;
    }
    const whole = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || !matchMedia(WIDE).matches) return;
        whole.disconnect();
        const advance = (next: number) => {
          setStep(next);
          if (next < LAST) timer.current = window.setTimeout(advance, STEP_MS, next + 1);
        };
        timer.current = window.setTimeout(advance, 350, 0);
      },
      { threshold: 0.5 },
    );
    const each = new IntersectionObserver(
      (entries) => {
        if (matchMedia(WIDE).matches) return;
        for (const e of entries) {
          if (e.isIntersecting) setStep((now) => Math.max(now, items.current.indexOf(e.target as HTMLLIElement)));
        }
      },
      { rootMargin: "0px 0px -35% 0px", threshold: 0.3 },
    );
    if (path.current) whole.observe(path.current);
    items.current.forEach((li) => li && each.observe(li));
    return () => {
      whole.disconnect();
      each.disconnect();
      clearTimeout(timer.current);
    };
  }, []);

  function choose(i: number) {
    clearTimeout(timer.current);
    setStep(i);
  }

  const line = "absolute left-[21px] top-2 h-[calc(100%-0.5rem)] w-0.5 lg:left-0 lg:top-[5px] lg:h-0.5 lg:w-full";
  const slide = "transition-transform duration-[800ms]";

  return (
    <section id="how-it-works" className="on-forest bg-forest py-16 text-chalk md:py-28">
      <div className="wrap">
        <h2 className="heading max-w-[22ch]">Coaching that follows your tournament calendar</h2>
        <p className="mt-4 max-w-[38rem] text-lg leading-7 text-chalk-soft">
          Improvement comes from repeating this cycle over months, so I work with players who are
          ready to keep going.
        </p>

        <div ref={path} className="relative mt-12 lg:mt-24">
          <span aria-hidden className={`${line} bg-square/25`} />
          <span aria-hidden className={`${line} ${slide} origin-top-left bg-mint`} style={{ transform: place.line }} />
          <ol className="lg:grid lg:grid-cols-4 lg:gap-x-8">
            {coachingSteps.map((s, i) => {
              const lit = i <= step;
              return (
                <li
                  key={s.title}
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  className="relative pb-10 pl-15 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-9"
                >
                  <span
                    aria-hidden
                    className={`absolute left-4 top-2 h-3 w-3 rounded-full transition-[background-color,box-shadow] duration-500 lg:left-0 lg:top-0 ${
                      lit ? "bg-mint" : "bg-[#7f9a8b]"
                    } ${i === step ? "shadow-[0_0_0_7px_rgb(111_220_154/0.2)]" : ""}`}
                  />
                  <div className={`transition-opacity duration-500 ${lit ? "" : "opacity-50"}`}>
                    <p className={`text-[0.9375rem] leading-6 transition-colors duration-500 ${lit ? "text-mint" : "text-square"}`}>{s.when}</p>
                    <h3 className="mt-1 font-display text-2xl font-medium leading-8 lg:text-xl">{s.title}</h3>
                    <p className="mt-2 max-w-[34rem] leading-6 text-chalk-soft">{s.text}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => choose(i)}
                    aria-label={`Move the pawn to step ${i + 1}: ${s.title}`}
                    className="absolute inset-0 cursor-pointer rounded-lg"
                  />
                </li>
              );
            })}
          </ol>
          <span aria-hidden className={`pointer-events-none absolute left-0 top-0 h-11 w-11 ${slide}`} style={{ transform: place.piece }}>
            <Pawn className={`absolute inset-0 transition-opacity duration-500 ${step === LAST ? "opacity-0" : ""}`} />
            <Queen className={`absolute inset-0 transition-opacity duration-500 ${step === LAST ? "" : "opacity-0"}`} />
          </span>
        </div>
      </div>
    </section>
  );
}
