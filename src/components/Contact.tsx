import { useState } from "react";
import { coachingTracks } from "../data/content";
import { emailLink, site, whatsappLink } from "../data/site";

const LABEL = "mb-1.5 block text-[0.9375rem] font-medium leading-5";
const FIELD = "field transition-colors placeholder:text-muted hover:border-ink/70";

interface ContactProps {
  program: string;
  onProgramChange: (program: string) => void;
}

/**
 * There is no backend. The form writes the message, then opens it in the
 * visitor's own email app or WhatsApp for them to send. Nothing is stored.
 */
export default function Contact({ program, onProgramChange }: ContactProps) {
  const [country, setCountry] = useState("");
  const [age, setAge] = useState("");
  const [rating, setRating] = useState("");
  const [goal, setGoal] = useState("");

  const details = [
    ["Country", country],
    ["Player's age", age],
    ["Current rating", rating],
    ["Program", program],
    ["Goal", goal],
  ]
    .filter(([, value]) => value.trim())
    .map(([name, value]) => `${name}: ${value.trim()}`)
    .join("\n");
  const message = ["Hi Dibya, I'd like to talk about chess coaching.", details].filter(Boolean).join("\n\n");

  return (
    <section id="contact" className="on-forest bg-forest py-16 text-chalk md:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="self-start">
          <h2 className="heading">Let's work together.</h2>
          <p className="mt-4 max-w-[30rem] text-lg leading-7 text-chalk-soft">
            Tell me about the player, their current level, and what they hope to achieve. I'll
            personally review your details and get back to you to discuss the right coaching approach.
          </p>
          <p className="mt-6 max-w-[30rem] border-t border-chalk/20 pt-6 text-[0.9375rem] leading-6 text-chalk-soft">
            Coaching availability depends on scheduling compatibility and individual fit. I'm currently
            prioritizing students from selected international markets.
          </p>
          <p className="mt-6 text-[0.9375rem] leading-6 text-chalk-soft">Prefer to write to me directly?</p>
          <ul className="text-[0.9375rem]">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center break-all text-chalk underline underline-offset-4">
                {site.email}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-chalk underline underline-offset-4">
                Message me on WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <form className="self-start rounded-2xl bg-paper p-6 text-ink sm:p-8" onSubmit={(e) => e.preventDefault()}>
          <h3 className="font-display text-2xl font-medium leading-8">Tell me about your chess journey.</h3>

          <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-4">
            <div>
              <label htmlFor="country" className={LABEL}>Country</label>
              <input id="country" autoComplete="country-name" value={country} onChange={(e) => setCountry(e.target.value)} className={FIELD} />
            </div>
            <div>
              <label htmlFor="age" className={LABEL}>Player's age</label>
              <input id="age" inputMode="numeric" maxLength={3} value={age} onChange={(e) => setAge(e.target.value)} className={FIELD} />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label htmlFor="rating" className={LABEL}>Current rating</label>
              <input
                id="rating"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                placeholder="US Chess 1100, or none"
                className={FIELD}
              />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label htmlFor="program" className={LABEL}>Program</label>
              <select id="program" value={program} onChange={(e) => onProgramChange(e.target.value)} className={FIELD}>
                <option value="">Not sure yet</option>
                {coachingTracks.map((t) => (
                  <option key={t.title}>{t.title}</option>
                ))}
              </select>
            </div>
            <div className="col-span-2">
              <label htmlFor="goal" className={LABEL}>Chess improvement goal</label>
              <textarea id="goal" rows={2} value={goal} onChange={(e) => setGoal(e.target.value)} className={`${FIELD} block`} />
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <a href={emailLink(message, "Chess coaching enquiry")} className="btn bg-board text-white hover:bg-board-dark">
              Send by email
            </a>
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-board text-white hover:bg-board-dark"
            >
              Send on WhatsApp
            </a>
          </div>
          <p className="mt-3 text-sm leading-5 text-muted">Your message opens ready to send. Just press send there.</p>
        </form>
      </div>
    </section>
  );
}
