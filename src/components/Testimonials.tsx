import { useState } from "react";
import { testimonials, type Testimonial } from "../data/testimonials";

function Review({ t, lead = false }: { t: Testimonial; lead?: boolean }) {
  const [full, setFull] = useState(false);
  return (
    <figure>
      <blockquote className={`whitespace-pre-line ${lead ? "text-2xl leading-9 md:text-[2rem] md:leading-[2.75rem]" : "leading-7"}`}>
        “{full || !t.excerpt ? t.quote : t.excerpt}”
      </blockquote>
      {t.excerpt && (
        <button
          type="button"
          onClick={() => setFull((v) => !v)}
          aria-expanded={full}
          className="min-h-11 font-medium text-pen underline-offset-4 hover:underline"
        >
          {full ? "Show less" : "Read the full review"}
        </button>
      )}
      <figcaption className="mt-4 text-[0.9375rem] leading-6">
        <span className="font-medium">{t.name}</span>
        <span className="block text-muted">{t.role}</span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  // Parents first. The shortest parent review leads.
  const ordered = [...testimonials].sort((a, b) => a.from.localeCompare(b.from) || a.quote.length - b.quote.length);
  const [lead, ...rest] = ordered;
  return (
    <section id="reviews" className="band">
      <div className="wrap">
        <h2 className="heading">What parents and adult students say</h2>
        <div className="mt-10 max-w-[58rem]">
          <Review t={lead} lead />
        </div>
        <div className="mt-14 grid gap-12 border-t border-ink/10 pt-10 lg:grid-cols-3 lg:gap-10">
          {rest.map((t) => (
            <Review key={t.name} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
