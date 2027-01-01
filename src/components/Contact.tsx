import { useState } from "react";
import { coachingTracks } from "../data/content";
import { emailLink, site, whatsappLink } from "../data/site";

const zones = ["Eastern", "Central", "Mountain", "Pacific", "Alaska", "Hawaii", "Outside the US"];

/** Best guess from the visitor's browser. They can change it. */
function guessZone(): string {
  const now = new Date();
  const name =
    new Intl.DateTimeFormat("en-US", { timeZoneName: "longGeneric" })
      .formatToParts(now)
      .find((p) => p.type === "timeZoneName")?.value ?? "";
  return zones.find((z) => name === `${z} Time` || name === `${z} Standard Time` || name.startsWith(`${z}-`)) ?? "";
}

interface ContactProps {
  program: string;
  onProgramChange: (program: string) => void;
}

/**
 * There is no backend. The form writes the message, then opens it in the
 * visitor's own email app or WhatsApp for them to send.
 */
export default function Contact({ program, onProgramChange }: ContactProps) {
  const [player, setPlayer] = useState("My child");
  const [rating, setRating] = useState("");
  const [zone, setZone] = useState(guessZone);
  const [goal, setGoal] = useState("");

  const details = [
    `Who it's for: ${player}`,
    rating && `Current rating: ${rating}`,
    program && `Program: ${program}`,
    zone && `Time zone: ${zone}`,
    goal && `Goal: ${goal}`,
  ]
    .filter(Boolean)
    .join("\n");
  const message = `Hi Dibya, I'd like to talk about chess coaching.\n\n${details}`;

  const label = "mb-2 block text-[0.9375rem] font-medium leading-5";

  return (
    <section id="contact" className="on-forest bg-forest py-16 text-chalk md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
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

        <form className="rounded-2xl bg-paper p-6 text-ink sm:p-8" onSubmit={(e) => e.preventDefault()}>
          <fieldset>
            <legend className={label}>Who is it for?</legend>
            <div className="grid grid-cols-2 gap-3">
              {["My child", "Me"].map((p) => (
                <label
                  key={p}
                  className="field flex cursor-pointer items-center gap-3 has-checked:border-board has-checked:bg-square/60"
                >
                  <input
                    type="radio"
                    name="player"
                    checked={player === p}
                    onChange={() => setPlayer(p)}
                    className="h-4 w-4 accent-board"
                  />
                  {p}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="rating" className={label}>
                Current rating
              </label>
              <input
                id="rating"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                placeholder="US Chess 1100, or none yet"
                className="field placeholder:text-muted"
              />
            </div>
            <div>
              <label htmlFor="zone" className={label}>
                Time zone
              </label>
              <select id="zone" value={zone} onChange={(e) => setZone(e.target.value)} className="field">
                <option value="">Choose one</option>
                {zones.map((z) => (
                  <option key={z}>{z}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="program" className={label}>
              Program
            </label>
            <select id="program" value={program} onChange={(e) => onProgramChange(e.target.value)} className="field">
              <option value="">Not sure yet</option>
              {coachingTracks.map((t) => (
                <option key={t.title}>{t.title}</option>
              ))}
            </select>
          </div>

          <div className="mt-5">
            <label htmlFor="goal" className={label}>
              What is the goal?
            </label>
            <textarea
              id="goal"
              rows={3}
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="field block"
            />
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a href={emailLink(message)} className="btn bg-board text-white hover:bg-board-dark">
              Continue in email
            </a>
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border border-ink/25 hover:bg-square"
            >
              Continue in WhatsApp
            </a>
          </div>
          <p className="mt-4 text-sm leading-5 text-muted">
            Your message opens ready to send. This page doesn't store anything you type.
          </p>
        </form>
      </div>
    </section>
  );
}
