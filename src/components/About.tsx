import { Fragment } from "react";
import Reveal from "./Reveal";
import { about, credentials } from "../data/content";

/** Renders a string with **bold** segments as <strong>, leaving the rest as text. */
function renderRich(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    // Odd indices are the captured (bold) groups; even indices are plain text.
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export default function About() {
  return (
    <section id="about" className="container-px mx-auto max-w-6xl scroll-mt-24 py-24 md:py-32">
      <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:items-center md:gap-16">
        {/* Left — portrait + credentials beneath it */}
        <Reveal>
          <div className="mx-auto w-full max-w-xs md:mx-0">
            {/* Photo with bold forest stroke */}
            <div className="aspect-[4/5] overflow-hidden rounded-[1.5rem] shadow-[0_18px_45px_-28px_rgba(22,20,15,0.35)] ring-[3px] ring-forest">
              <img
                src="/About_Dibya.jpg"
                alt="Coach Dibya"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Credentials — below the photo, aligned to its width */}
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line text-center">
              {credentials.map((c) => (
                <div key={c.label} className="flex flex-col bg-ivory px-4 py-5">
                  <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                    {c.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-base font-medium leading-snug text-forest">
                    {c.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        {/* Right — narrative */}
        <div>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
              {about.eyebrow}
            </p>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-medium leading-tight tracking-tight text-ink md:text-[2.6rem]">
              {about.heading}
            </h2>
          </Reveal>

          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p>{renderRich(p)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
