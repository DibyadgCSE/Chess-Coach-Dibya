import { students, tournaments, type Student } from "../data/students";

/*
  The rating chart is a chessboard. Each file is 200 points wide, the width of a
  US Chess rating class, and each student is an arrow from start to current rating.
*/
const MIN = 400;
const FILE = 200;
const FILES = 9; // 400 to 2200
const files = Array.from({ length: FILES }, (_, i) => MIN + i * FILE);
const pos = (rating: number) => ((rating - MIN) / (FILE * FILES)) * 100;

const systemName = { USCF: "US Chess", FIDE: "FIDE", "Chess.com": "Chess.com", Lichess: "Lichess" };
// US Chess first, then FIDE, then online ratings. Biggest gain first within each.
const systemOrder: Student["ratingSystem"][] = ["USCF", "FIDE", "Chess.com", "Lichess"];
const GRID = "md:grid md:grid-cols-[10rem_1fr_9rem] md:gap-x-4 lg:grid-cols-[14rem_1fr_9rem] lg:gap-x-6";

function RatingRow({ s, row }: { s: Student; row: number }) {
  const start = pos(s.ratingBefore);
  const end = pos(s.ratingAfter);
  const context = `${systemName[s.ratingSystem]}, ${s.timeframe.toLowerCase()}`;
  const lead = Boolean(s.featured);

  // Phones: the text sits on the board above the arrow, so the rows join into one board.
  // Tablets and up: name, board and gain sit side by side.
  return (
    <li className={`${GRID} relative min-h-19 md:min-h-0 md:items-center`}>
      <div className="absolute inset-0 grid grid-cols-9 md:hidden" aria-hidden>
        {files.map((f, i) => (
          <span key={f} className={(i + row) % 2 ? "bg-square" : "bg-card"} />
        ))}
      </div>

      <div className="relative px-2 pt-1.5 md:p-0">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="whitespace-nowrap font-medium leading-5">{s.name}</h3>
          <p className="shrink-0 text-xs leading-5 text-ink-soft min-[360px]:text-[0.8125rem] md:hidden">
            {context} <span className="ml-1 text-base font-medium tabular-nums text-ink">+{s.ratingAfter - s.ratingBefore}</span>
          </p>
        </div>
        <p className="text-[0.8125rem] leading-5 text-ink-soft md:mt-0.5 md:text-sm md:text-muted">{s.highlight}</p>
      </div>

      <div className="relative">
        <div className="hidden grid-cols-9 md:grid" aria-hidden>
          {files.map((f, i) => (
            <span key={f} className={`h-[4.5rem] ${(i + row) % 2 ? "bg-square" : "bg-card"}`} />
          ))}
        </div>
        <p className="sr-only">
          {systemName[s.ratingSystem]} rating from {s.ratingBefore} to {s.ratingAfter}
        </p>
        <div
          aria-hidden
          className={`relative flex h-7 items-center md:absolute md:inset-y-0 md:h-auto ${lead ? "text-board" : "text-ink-soft"}`}
          style={{ left: `${start}%`, width: `${end - start}%` }}
        >
          <span className="absolute left-0 h-3 w-3 -translate-x-1/2 rounded-full bg-current" />
          <span className={`mr-2 w-full bg-current ${lead ? "h-2" : "h-1"}`} />
          <svg viewBox="0 0 12 16" className="absolute right-0 h-4 w-3">
            <path d="M0 0 12 8 0 16Z" fill="currentColor" />
          </svg>
          <span className="absolute right-full mr-2 text-xs tabular-nums text-ink-soft lg:mr-3 lg:text-sm">{s.ratingBefore}</span>
          <span className="absolute left-full ml-1 text-xs font-medium tabular-nums text-ink md:text-sm lg:ml-2 lg:text-base">
            {s.ratingAfter}
          </span>
        </div>
      </div>

      <p className="hidden text-right md:block">
        <span className={`block font-display text-2xl font-medium leading-7 tabular-nums ${lead ? "text-board" : ""}`}>
          +{s.ratingAfter - s.ratingBefore}
        </span>
        <span className="text-sm leading-5 text-muted">{context}</span>
      </p>
    </li>
  );
}

const photos = [
  { src: "/prize-1.webp", alt: "Student wearing a medal beside a US Chess Federation banner" },
  { src: "/prize-2.webp", alt: "Student holding a trophy in front of a Georgia Chess banner" },
];

export default function Results() {
  return (
    <section id="results" className="py-16 md:py-28">
      <div className="wrap">
        <h2 className="heading max-w-[24ch]">Where six students started and where they are now</h2>
        <p className="mt-4 max-w-[38rem] text-lg leading-7 text-ink-soft">
          Every square is 200 points, the width of a US Chess rating class. Chauncey crossed three
          of those lines, from Class D to Class&nbsp;A.
        </p>

        <ol className="mt-12">
          {[...students]
            .sort(
              (a, b) =>
                systemOrder.indexOf(a.ratingSystem) - systemOrder.indexOf(b.ratingSystem) ||
                b.ratingAfter - b.ratingBefore - (a.ratingAfter - a.ratingBefore),
            )
            .map((s, i) => (
              <RatingRow key={s.name} s={s} row={i} />
            ))}
        </ol>
        <div className={`${GRID} mt-2 text-xs tabular-nums text-muted`} aria-hidden>
          <div className="grid grid-cols-9 md:col-start-2">
            {files.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </div>
        </div>
        <p className="mt-6 max-w-[42rem] text-sm leading-5 text-muted md:ml-44 lg:ml-62">
          US Chess, FIDE and Chess.com ratings use different scales, so compare each player with
          their own start. Progress depends on practice and how often you play.
        </p>

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h3 className="font-display text-2xl font-medium leading-8">Recent tournament results</h3>
            <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
              {tournaments.map((t) => (
                <li key={`${t.student}-${t.event}`} className="flex items-baseline justify-between gap-4 py-3">
                  <div>
                    <p className="leading-6">{t.event}</p>
                    <p className="text-sm leading-5 text-muted">
                      {t.student}, {t.year}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-medium">{t.result}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3 self-start">
            {photos.map((p) => (
              <img
                key={p.src}
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="aspect-[3/4] w-full rounded-lg object-cover object-[50%_30%]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
