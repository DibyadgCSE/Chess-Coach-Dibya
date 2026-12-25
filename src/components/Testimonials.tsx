import { Quote } from "lucide-react";
import Reveal from "./Reveal";
import { testimonials } from "../data/testimonials";

export default function Testimonials() {
  return (
    <section id="testimonials" className="container-px mx-auto max-w-6xl scroll-mt-24 py-24 md:py-32">
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
            In their words
          </p>
          <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-ink md:text-[2.6rem]">
            Trusted by students &amp; parents alike.
          </h2>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={(i % 2) * 0.08}>
            <figure className="flex h-full flex-col rounded-2xl border border-line bg-ivory p-7 md:p-8">
              <Quote className="h-7 w-7 text-brass/60" aria-hidden />
              <blockquote className="mt-4 flex-1 whitespace-pre-line font-display text-lg leading-relaxed text-ink md:text-xl">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-forest/10 font-display text-lg font-medium text-forest">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold text-ink">{t.name}</span>
                  <span className="block text-sm text-muted">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
