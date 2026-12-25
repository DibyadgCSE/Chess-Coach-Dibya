import { Fragment } from "react";
import { about, credentials } from "../data/content";

/** Renders a string with **bold** segments as <strong>, leaving the rest as text. */
function renderRich(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    // Odd indices are the captured (bold) groups; even indices are plain text.
    i % 2 === 1 ? (
      <strong key={i} className="font-medium text-ink">
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export default function About() {
  return (
    <section id="about" className="pb-20 md:pb-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-20">
        <img
          src="/dibya-with-trophies.webp"
          alt="Dibya holding two chess trophies"
          width={960}
          height={944}
          loading="lazy"
          className="aspect-square w-full rounded-lg object-cover lg:aspect-[4/5]"
        />
        <div>
          <h2 className="heading">{about.heading}</h2>
          <div className="mt-6 space-y-4 text-lg leading-7 text-ink-soft">
            {about.paragraphs.map((p) => (
              <p key={p}>{renderRich(p)}</p>
            ))}
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-ink/10 pt-6 sm:grid-cols-4">
            {credentials.map((c) => (
              <div key={c.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-sm text-muted">{c.label}</dt>
                <dd className="font-display text-xl font-medium leading-6 tabular-nums">{c.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
