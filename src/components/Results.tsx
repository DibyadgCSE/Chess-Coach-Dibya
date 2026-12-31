import type { ReactNode } from "react";
import { students, tournamentGroups, type Student } from "../data/students";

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

const gain = (s: Student) => `+${s.ratingAfter - s.ratingBefore}`;
const context = (s: Student) => `${systemName[s.ratingSystem]}, ${s.timeframe.toLowerCase()}`;

/** The line from a student's starting rating to the current one, placed on a board. */
function Arrow({ s, children }: { s: Student; children?: ReactNode }) {
  const start = pos(s.ratingBefore);
  return (
    <div
      aria-hidden
      className={`absolute inset-y-0 flex items-center ${s.featured ? "text-board" : "text-ink-soft"}`}
      style={{ left: `${start}%`, width: `${pos(s.ratingAfter) - start}%` }}
    >
      <span className="absolute left-0 h-3 w-3 -translate-x-1/2 rounded-full bg-current" />
      <span className={`mr-2 w-full bg-current ${s.featured ? "h-2" : "h-1"}`} />
      <svg viewBox="0 0 12 16" className="absolute right-0 h-4 w-3">
        <path d="M0 0 12 8 0 16Z" fill="currentColor" />
      </svg>
      {children}
    </div>
  );
}

function BoardRow({ row, height }: { row: number; height: string }) {
  return (
    <div className="grid grid-cols-9" aria-hidden>
      {files.map((f, i) => (
        <span key={f} className={`${height} ${(i + row) % 2 ? "bg-square" : "bg-card"}`} />
      ))}
    </div>
  );
}

function Scale() {
  return (
    <div className="grid grid-cols-9 md:col-start-2">
      {files.map((f) => (
        <span key={f}>{f}</span>
      ))}
    </div>
  );
}

/** Tablets and desktop: one row of the shared board. */
function RatingRow({ s, row }: { s: Student; row: number }) {
  return (
    <li className={`${GRID} items-center`}>
      <div>
        <h3 className="font-medium leading-5">{s.name}</h3>
        <p className="mt-0.5 text-sm leading-5 text-muted">{s.highlight}</p>
      </div>
      <div className="relative">
        <BoardRow row={row} height="h-[4.5rem]" />
        <p className="sr-only">
          {systemName[s.ratingSystem]} rating from {s.ratingBefore} to {s.ratingAfter}
        </p>
        <Arrow s={s}>
          <span className="absolute right-full mr-2 text-xs tabular-nums text-ink-soft lg:mr-3 lg:text-sm">{s.ratingBefore}</span>
          <span className="absolute left-full ml-1 text-sm font-medium tabular-nums text-ink lg:ml-2 lg:text-base">{s.ratingAfter}</span>
        </Arrow>
      </div>
      <p className="text-right">
        <span className={`block font-display text-2xl font-medium leading-7 tabular-nums ${s.featured ? "text-board" : ""}`}>
          {gain(s)}
        </span>
        <span className="text-sm leading-5 text-muted">{context(s)}</span>
      </p>
    </li>
  );
}

/** Phones: the featured student gets the board, everyone else follows in a list. */
function PhoneResults({ ordered }: { ordered: Student[] }) {
  const lead = ordered.find((s) => s.featured) ?? ordered[0];
  return (
    <div className="mt-10 md:hidden">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-[1.375rem] font-medium leading-7">{lead.name}</h3>
          <p className="max-w-48 text-sm leading-5 text-muted">{lead.highlight}</p>
        </div>
        <p className="shrink-0 text-right text-sm leading-5 text-muted">{context(lead)}</p>
      </div>
      <p className="sr-only">
        {systemName[lead.ratingSystem]} rating from {lead.ratingBefore} to {lead.ratingAfter}
      </p>
      <div className="relative mt-3">
        {[0, 1, 2].map((row) => (
          <BoardRow key={row} row={row} height="h-10" />
        ))}
        <Arrow s={lead}>
          <span className="absolute bottom-1/2 left-0 mb-2.5 -translate-x-1/2 font-medium leading-5 tabular-nums text-ink">{lead.ratingBefore}</span>
          <span className="absolute bottom-1/2 right-0 mb-2.5 translate-x-1/2 text-xl font-semibold leading-6 tabular-nums text-ink">{lead.ratingAfter}</span>
        </Arrow>
      </div>
      <div className="mt-1.5 text-xs tabular-nums text-muted" aria-hidden>
        <Scale />
      </div>

      <ul className="mt-7 divide-y divide-ink/10 border-y border-ink/10">
        {ordered
          .filter((s) => s !== lead)
          .map((s) => (
            <li key={s.name} className="flex justify-between gap-3 py-3.5">
              <div>
                <h3 className="text-[1.0625rem] font-medium leading-6">{s.name}</h3>
                <p className="text-sm leading-5 text-muted">{s.highlight}</p>
              </div>
              <p className="shrink-0 text-right">
                <span className="block text-[1.0625rem] leading-6 tabular-nums">
                  <span className="text-muted">
                    {s.ratingBefore} <span aria-hidden>→</span>
                    <span className="sr-only">to</span>
                  </span>{" "}
                  <span className="font-semibold">{s.ratingAfter}</span>
                </span>
                <span className="text-sm leading-5 text-muted">{context(s)}</span>
              </p>
            </li>
          ))}
      </ul>
    </div>
  );
}

const photos = [
  { src: "/prize-1.webp", focus: "xl:origin-top xl:scale-[1.02] xl:object-[41%_50%]", alt: "Student wearing a medal beside a US Chess Federation banner" },
  { src: "/prize-2.webp", focus: "xl:object-[39%_50%]", alt: "Student holding a trophy in front of a Georgia Chess banner" },
];

export default function Results() {
  const ordered = [...students].sort(
    (a, b) =>
      systemOrder.indexOf(a.ratingSystem) - systemOrder.indexOf(b.ratingSystem) ||
      b.ratingAfter - b.ratingBefore - (a.ratingAfter - a.ratingBefore),
  );

  return (
    <section id="results" className="py-16 md:py-28">
      <div className="wrap">
        <h2 className="heading max-w-[24ch]">Where six students started and where they are now</h2>
        <p className="mt-4 max-w-[38rem] text-lg leading-7 text-ink-soft">
          Every square is 200 points, the width of a US Chess rating class. Chauncey crossed three
          of those lines, from Class D to Class&nbsp;A.
        </p>

        <PhoneResults ordered={ordered} />
        <div className="mt-12 hidden md:block">
          <ol>
            {ordered.map((s, i) => (
              <RatingRow key={s.name} s={s} row={i} />
            ))}
          </ol>
          <div className={`${GRID} mt-2 text-xs tabular-nums text-muted`} aria-hidden>
            <Scale />
          </div>
        </div>
        <p className="mt-6 max-w-[42rem] text-sm leading-5 text-muted md:ml-44 lg:ml-62">
          US Chess, FIDE and Chess.com ratings use different scales, so compare each player with
          their own start. Progress depends on practice and how often you play.
        </p>

        <div className="mt-14 grid gap-10 md:mt-20 xl:grid-cols-[24rem_1fr] xl:gap-12">
          <div>
            <h3 className="font-display text-2xl font-medium leading-8">Tournament results</h3>
            {tournamentGroups.map((g) => (
              <div key={g.title} className="mt-6">
                <h4 className="text-[0.9375rem] font-medium leading-6 text-board">{g.title}</h4>
                <ul className="mt-1.5 divide-y divide-ink/10 border-y border-ink/10">
                  {g.results.map((t) => (
                    <li key={`${t.student}-${t.event}`} className="grid grid-cols-[3rem_1fr] items-baseline py-3">
                      <p className="font-display text-xl font-medium leading-6">{t.result}</p>
                      <div>
                        <p className="leading-6">{t.event}</p>
                        <p className="text-sm leading-5 text-muted">
                          {t.student}
                          {t.year && `, ${t.year}`}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {/* On desktop the photos take the height of the list, so both columns start and end together.
              The first photo is wider to keep the whole US Chess name on the banner in view. */}
          <div className="grid grid-cols-2 gap-3 self-start xl:grid-cols-[8fr_5fr] xl:self-stretch">
            {photos.map((p) => (
              <div key={p.src} className="relative aspect-[3/4] overflow-hidden rounded-lg xl:aspect-auto">
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover object-[50%_30%] ${p.focus}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
