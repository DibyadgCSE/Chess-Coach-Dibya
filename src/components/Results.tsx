import { students, tournaments } from "../data/students";

const systemName = { USCF: "US Chess", FIDE: "FIDE", "Chess.com": "Chess.com", Lichess: "Lichess" };

// US Chess rating classes, 200 points each, for the featured student's climb.
const classes = [
  { name: "Class D", from: 1200 },
  { name: "Class C", from: 1400 },
  { name: "Class B", from: 1600 },
  { name: "Class A", from: 1800 },
];
const pos = (rating: number) => ((rating - 1200) / 800) * 100;

const photos = [
  { src: "/prize-1.webp", alt: "Student wearing a medal beside a US Chess Federation banner" },
  { src: "/prize-2.webp", alt: "Student holding a trophy in front of a Georgia Chess banner" },
];

export default function Results() {
  const lead = students.find((s) => s.featured)!;
  const rest = students
    .filter((s) => !s.featured)
    .sort((a, b) => b.ratingAfter - b.ratingBefore - (a.ratingAfter - a.ratingBefore));

  return (
    <section id="results" className="band border-t border-ink/10">
      <div className="wrap">
        <h2 className="heading max-w-[20ch]">Chauncey went from Class D to Class A in two years</h2>
        <p className="mt-4 max-w-[38rem] text-lg leading-7 text-soft">
          He started at {lead.ratingBefore} US Chess and has reached {lead.ratingAfter}, winning
          several US Chess tournaments along the way.
        </p>

        <div className="relative mt-12 h-56 sm:h-64">
          <p className="sr-only">
            US Chess rating from {lead.ratingBefore} to {lead.ratingAfter}
          </p>
          <div className="grid h-full grid-cols-4" aria-hidden>
            {classes.map((c, i) => (
              <div key={c.name} className={`flex flex-col justify-end p-2 sm:p-3 ${i % 2 ? "bg-tint" : "bg-[#dfe7f3]"}`}>
                <span className="text-xs font-medium leading-4 sm:text-sm sm:leading-5">{c.name}</span>
                <span className="text-xs leading-4 tabular-nums text-muted sm:text-sm sm:leading-5">{c.from}</span>
              </div>
            ))}
          </div>
          <div aria-hidden className="absolute top-[45%]" style={{ left: `${pos(lead.ratingBefore)}%`, right: `${100 - pos(lead.ratingAfter)}%` }}>
            <span className="absolute inset-x-0 h-1 -translate-y-1/2 bg-pen" />
            <span className="absolute left-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-pen bg-white" />
            <span className="absolute right-0 h-4 w-4 -translate-y-1/2 translate-x-1/2 rounded-full bg-pen" />
            <span className="absolute bottom-4 left-0 -translate-x-1/2 text-xl font-medium leading-7 tabular-nums sm:text-2xl">{lead.ratingBefore}</span>
            <span className="absolute bottom-5 right-0 translate-x-[12%] text-3xl sm:translate-x-1/3 font-medium leading-9 tabular-nums text-pen sm:text-5xl sm:leading-[3.25rem]">
              {lead.ratingAfter}
              {/* Circled by hand, the way a player marks the key moment. */}
              <svg viewBox="0 0 160 80" preserveAspectRatio="none" className="absolute -inset-x-4 -inset-y-1 h-[calc(100%+0.5rem)] w-[calc(100%+2rem)]" fill="none">
                <path d="M96 5C48 1 6 16 5 40c-1 25 41 36 80 35 40-1 70-15 70-37C155 15 112 3 62 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </span>
          </div>
        </div>

        <h3 className="mt-16 text-2xl font-medium leading-8">Five more students</h3>
        <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
          {rest.map((s) => (
            <li key={s.name} className="grid grid-cols-[1fr_auto] items-center gap-x-4 py-3 md:grid-cols-[1fr_1.4fr_11rem_4rem] md:gap-x-6">
              <p className="font-medium leading-6">{s.name}</p>
              <p className="text-right text-lg leading-6 tabular-nums md:order-3">
                <span className="text-muted">{s.ratingBefore}</span>
                <span className="mx-2 text-muted" aria-label="to">→</span>
                <span className="font-medium">{s.ratingAfter}</span>
              </p>
              <p className="text-[0.9375rem] leading-6 text-soft md:order-2">
                {s.highlight}
                <span className="block text-sm leading-5 text-muted">
                  {systemName[s.ratingSystem]}, {s.timeframe.toLowerCase()}
                </span>
              </p>
              <p className="self-start text-right leading-6 tabular-nums text-soft md:order-4 md:self-center">
                +{s.ratingAfter - s.ratingBefore}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-[42rem] text-sm leading-5 text-muted">
          US Chess, FIDE and Chess.com ratings use different scales, so compare each player with
          their own start. Progress depends on practice and how often you play.
        </p>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h3 className="text-2xl font-medium leading-8">Recent tournament results</h3>
            <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
              {tournaments.map((t) => (
                <li key={`${t.student}-${t.event}`} className="flex items-baseline justify-between gap-4 py-3">
                  <div>
                    <p className="leading-6">{t.event}</p>
                    <p className="text-sm leading-5 text-muted">
                      {t.student}, {t.year}
                    </p>
                  </div>
                  <p className="shrink-0 text-[0.9375rem] font-medium">{t.result}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3 self-start">
            {photos.map((p) => (
              <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className="aspect-[3/4] w-full rounded-lg object-cover object-[50%_30%]" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
