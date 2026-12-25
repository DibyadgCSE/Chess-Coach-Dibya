import { useState } from "react";
import { testimonials, type Testimonial } from "../data/testimonials";

function Review({ t }: { t: Testimonial }) {
  const [full, setFull] = useState(false);
  const text = full || !t.excerpt ? t.quote : t.excerpt;

  return (
    <figure>
      <blockquote className="whitespace-pre-line text-lg leading-7">“{text}”</blockquote>
      {t.excerpt && (
        <button
          type="button"
          onClick={() => setFull((v) => !v)}
          aria-expanded={full}
          className="mt-2 min-h-11 font-medium text-board underline-offset-4 hover:underline"
        >
          {full ? "Show less" : "Read the full review"}
        </button>
      )}
      <figcaption className="mt-3 text-[0.9375rem] leading-6">
        <span className="font-medium">{t.name}</span>
        <span className="block text-muted">{t.role}</span>
      </figcaption>
    </figure>
  );
}

const groups = [
  { from: "parent", title: "Parents" },
  { from: "student", title: "Adult students" },
] as const;

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-square/50 py-20 md:py-28">
      <div className="wrap">
        <h2 className="heading">What parents and adult students say</h2>
        <div className="mt-12 grid gap-16 lg:grid-cols-2 lg:gap-20">
          {groups.map((g) => (
            <div key={g.from}>
              <h3 className="border-b border-ink/15 pb-3 font-display text-xl font-medium leading-7">{g.title}</h3>
              <div className="mt-8 space-y-12">
                {testimonials
                  .filter((t) => t.from === g.from)
                  .map((t) => (
                    <Review key={t.name} t={t} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
