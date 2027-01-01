import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { coachingTracks } from "../data/content";
import { emailLink, site, whatsappLink } from "../data/site";

/*
 * There is no backend. "Send Message" writes the enquiry, then opens it in the
 * visitor's own email app or WhatsApp, where they press send. Nothing is stored.
 */

const platforms = ["FIDE", "US Chess", "Chess.com", "Lichess", "Other"];
const methods = ["Email", "WhatsApp", "Either"];
const LABEL = "mb-2 block text-[0.9375rem] font-medium leading-5";
const PHONE_HELP = "Start with + and your country code, like +1 512 555 0123.";

/** The visitor's time zone, such as "Central Time". They can change it. */
function guessZone(): string {
  return (
    new Intl.DateTimeFormat("en-US", { timeZoneName: "longGeneric" })
      .formatToParts(new Date())
      .find((p) => p.type === "timeZoneName")?.value ?? ""
  );
}

const empty = {
  player: "My child",
  country: "",
  age: "",
  rating: "",
  platform: "",
  goals: "",
  availability: "",
  zone: "",
  name: "",
  email: "",
  phone: "",
  method: "Either",
};
type Values = typeof empty;
type Errors = Partial<Record<keyof Values, string>>;

// The phone number library loads only when someone uses the WhatsApp field.
type PhoneLib = typeof import("libphonenumber-js/min");
let phoneLib: PhoneLib | null = null;
const loadPhoneLib = async () => (phoneLib ??= await import("libphonenumber-js/min"));

const plus = (raw: string) => raw.trim().replace(/^00/, "+");
const phoneOk = (raw: string) => {
  const n = plus(raw);
  return phoneLib ? phoneLib.isValidPhoneNumber(n) : /^\+[1-9][\d\s().-]{6,20}$/.test(n);
};

function writeMessage(v: Values, program: string): string {
  const block = (title: string, rows: [string, string][]) => {
    const filled = rows.filter(([, value]) => value.trim());
    return filled.length ? `${title}\n${filled.map(([k, value]) => `${k}: ${value.trim()}`).join("\n")}` : "";
  };
  return [
    "Hi Dibya, I'd like to talk about chess coaching.",
    block("ABOUT THE PLAYER", [
      ["Coaching for", v.player],
      ["Country", v.country],
      ["Age", v.age],
      ["Current rating", [v.rating, v.rating && v.platform && `(${v.platform})`].filter(Boolean).join(" ")],
    ]),
    block("COACHING PREFERENCES", [
      ["Program", program || "Not sure yet"],
      ["Goals", v.goals],
      ["Availability", v.availability],
      ["Time zone", v.zone],
    ]),
    block("CONTACT DETAILS", [
      ["Name", v.name],
      ["Email", v.email],
      ["WhatsApp", v.phone],
      ["Best way to reach me", v.method],
    ]),
  ]
    .filter(Boolean)
    .join("\n\n");
}

function Section({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <fieldset className="mt-8 border-t border-ink/15 pt-6">
      <legend className="sr-only">{title}</legend>
      <p aria-hidden className="font-display text-xl font-medium leading-7">
        <span className="mr-2 font-sans text-[0.9375rem] tabular-nums text-muted">{n} —</span>
        {title}
      </p>
      <div className="mt-5 grid grid-cols-2 items-end gap-x-3 gap-y-5 sm:gap-x-5">{children}</div>
    </fieldset>
  );
}

function Choices({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div role="radiogroup" aria-label={legend} className="col-span-2">
      <p aria-hidden className={LABEL}>{legend}</p>
      <div className={`grid gap-3 ${options.length === 3 ? "min-[400px]:grid-cols-3" : "grid-cols-2"}`}>
        {options.map((o) => (
          <label
            key={o}
            className="field flex cursor-pointer items-center gap-3 transition-colors hover:bg-square/40 has-checked:border-board has-checked:bg-square/60"
          >
            <input
              type="radio"
              name={name}
              checked={value === o}
              onChange={() => onChange(o)}
              className="h-4 w-4 shrink-0 accent-board"
            />
            {o}
          </label>
        ))}
      </div>
    </div>
  );
}

interface ContactProps {
  program: string;
  onProgramChange: (program: string) => void;
}

export default function Contact({ program, onProgramChange }: ContactProps) {
  const [v, setV] = useState<Values>(() => ({ ...empty, zone: guessZone() }));
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const done = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (ready) done.current?.focus();
  }, [ready]);

  const set = (key: keyof Values) => (value: string) => {
    setV((now) => ({ ...now, [key]: value }));
    setErrors((now) => ({ ...now, [key]: undefined, ...(key === "method" ? { phone: undefined } : {}) }));
  };

  const message = writeMessage(v, program);
  const subject = `Chess coaching enquiry${v.name.trim() ? ` from ${v.name.trim()}` : ""}`;

  async function tidyPhone() {
    if (!v.phone.trim()) return;
    const lib = await loadPhoneLib();
    const parsed = lib.parsePhoneNumberFromString(plus(v.phone));
    if (parsed?.isValid()) set("phone")(parsed.formatInternational());
    else setErrors((now) => ({ ...now, phone: PHONE_HELP }));
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const found: Errors = {};
    if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) found.email = "Please add your email, like name@example.com.";
    if (v.phone.trim() && !phoneOk(v.phone)) found.phone = PHONE_HELP;
    else if (!v.phone.trim() && v.method === "WhatsApp") found.phone = "Add your WhatsApp number, or choose Email or Either.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    setCopied(false);
    setReady(true);
    if (v.method === "Email") window.location.href = emailLink(message, subject);
    if (v.method === "WhatsApp") window.open(whatsappLink(message), "_blank", "noopener");
  }

  const text = (
    key: keyof Values,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
    hint?: string,
    wide = false,
    half = false, // stays half width on phones
  ) => (
    <div className={`self-start ${wide ? "col-span-2" : half ? "self-end" : "col-span-2 sm:col-span-1"}`}>
      <label htmlFor={key} className={LABEL}>
        {label}
        {hint && <span className="font-normal text-muted"> ({hint})</span>}
      </label>
      <input
        id={key}
        name={key}
        value={v[key]}
        onChange={(e) => set(key)(e.target.value)}
        aria-invalid={errors[key] ? true : undefined}
        aria-describedby={errors[key] ? `${key}-error` : undefined}
        className={`field transition-colors placeholder:text-muted hover:border-ink/70 ${errors[key] ? "border-[#a3322a]" : ""}`}
        {...props}
      />
      {errors[key] && (
        <p id={`${key}-error`} className="mt-1.5 text-sm leading-5 text-[#a3322a]">
          {errors[key]}
        </p>
      )}
    </div>
  );

  const sendEmail = (
    <a href={emailLink(message, subject)} className="btn bg-board text-white hover:bg-board-dark">
      Send by email
    </a>
  );
  const sendWhatsApp = (
    <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn bg-board text-white hover:bg-board-dark">
      Send on WhatsApp
    </a>
  );

  return (
    <section id="contact" className="on-forest bg-forest py-16 text-chalk md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div className="self-start lg:sticky lg:top-28">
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

        {ready ? (
          <div className="self-start rounded-2xl bg-paper p-6 text-ink sm:p-8">
            <h3 ref={done} tabIndex={-1} className="font-display text-[1.75rem] font-medium leading-9 outline-none">
              Thank you{v.name.trim() ? `, ${v.name.trim().split(/\s+/)[0]}` : ""}. One last step.
            </h3>
            <p className="mt-3 text-lg leading-7 text-ink-soft">
              {v.method === "Either"
                ? "Your message is written. Choose how to send it, then press send there."
                : `Your message is ready in ${v.method === "Email" ? "your email app" : "WhatsApp"}. Press send there and it comes straight to me.`}{" "}
              I'll read it personally and get back to you.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {sendEmail}
              {sendWhatsApp}
            </div>
            <div className="mt-8 border-t border-ink/15 pt-5">
              <p className="text-[0.9375rem] leading-6 text-ink-soft">
                Nothing opened? Copy your message and send it to <span className="break-words font-medium text-ink">{site.email}</span>.
              </p>
              <div className="mt-2 flex flex-wrap gap-x-6">
                <button
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(message).then(() => setCopied(true), () => {})}
                  className="min-h-11 font-medium text-board underline-offset-4 hover:underline"
                >
                  {copied ? "Copied" : "Copy my message"}
                </button>
                <button type="button" onClick={() => setReady(false)} className="min-h-11 font-medium text-board underline-offset-4 hover:underline">
                  Change my details
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form className="rounded-2xl bg-paper p-6 text-ink sm:p-8" onSubmit={submit} noValidate>
            <h3 className="font-display text-[1.75rem] font-medium leading-9">Tell me about your chess journey.</h3>
            <p className="mt-2 text-[0.9375rem] leading-6 text-ink-soft">
              Only your email is required. Share as much of the rest as you like.
            </p>

            <Section n="01" title="About the Player">
              <Choices legend="Who is coaching for?" name="player" options={["My child", "Me"]} value={v.player} onChange={set("player")} />
              {text("country", "Country", { autoComplete: "country-name" }, undefined, false, true)}
              {text("age", "Player's age", { inputMode: "numeric", maxLength: 3 }, undefined, false, true)}
              {text("rating", "Current chess rating", { placeholder: "1100, or none" }, undefined, false, true)}
              <div>
                <label htmlFor="platform" className={LABEL}>Rating platform</label>
                <select id="platform" value={v.platform} onChange={(e) => set("platform")(e.target.value)} className="field transition-colors hover:border-ink/70">
                  <option value="">Choose one</option>
                  {platforms.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </div>
            </Section>

            <Section n="02" title="Coaching Preferences">
              <div className="col-span-2">
                <label htmlFor="program" className={LABEL}>Preferred coaching program</label>
                <select id="program" value={program} onChange={(e) => onProgramChange(e.target.value)} className="field transition-colors hover:border-ink/70">
                  <option value="">Not sure yet</option>
                  {coachingTracks.map((t) => (
                    <option key={t.title}>{t.title}</option>
                  ))}
                </select>
              </div>
              <div className="col-span-2">
                <label htmlFor="goals" className={LABEL}>Chess improvement goals</label>
                <textarea
                  id="goals"
                  rows={3}
                  value={v.goals}
                  onChange={(e) => set("goals")(e.target.value)}
                  className="field block transition-colors hover:border-ink/70"
                />
              </div>
              {text("availability", "Weekly availability", { placeholder: "Weekday evenings, Saturdays" })}
              {text("zone", "Time zone")}
            </Section>

            <Section n="03" title="Contact Details">
              {text("name", "Full name", { autoComplete: "name" }, "parent or player", true)}
              {text("email", "Email address", { type: "email", autoComplete: "email", required: true }, "required")}
              {text(
                "phone",
                "WhatsApp number",
                { type: "tel", autoComplete: "tel", placeholder: "+1 512 555 0123", onFocus: loadPhoneLib, onBlur: tidyPhone },
                "optional",
              )}
              <Choices legend="Preferred contact method" name="method" options={methods} value={v.method} onChange={set("method")} />
            </Section>

            <button type="submit" className="btn mt-8 w-full bg-board text-white hover:bg-board-dark">
              Send Message
            </button>
            <p className="mt-4 text-sm leading-5 text-muted">
              Your message opens in your email app or WhatsApp, ready to send. This page doesn't store
              anything you type.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
