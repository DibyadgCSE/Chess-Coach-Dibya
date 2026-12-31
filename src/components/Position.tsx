import { useState } from "react";

/*
  A real position the visitor can solve: Morphy's "Opera Game", Paris 1858, move 16.
  White mates in two with Qb8+, Nxb8, Rd8#. The legal moves were generated and
  checked with python-chess, so no chess engine ships with the page.
*/
type Board = Record<string, string>;
type Moves = Record<string, string[]>;

const start: Board = {
  e8: "bK", f8: "bB", h8: "bR", a7: "bP", d7: "bN", f7: "bP", g7: "bP", h7: "bP",
  e6: "bQ", e5: "bP", g5: "wB", e4: "wP", b3: "wQ",
  a2: "wP", b2: "wP", c2: "wP", f2: "wP", g2: "wP", h2: "wP", c1: "wK", d1: "wR",
};

const steps: { legal: Moves; from: string; to: string; hint: string }[] = [
  {
    legal: {
      g5: ["d8", "e7", "h6", "f6", "h4", "f4", "e3", "d2"],
      b3: ["b8", "b7", "e6", "b6", "d5", "b5", "c4", "b4", "a4", "h3", "g3", "f3", "e3", "d3", "c3", "a3"],
      d1: ["d7", "d6", "d5", "d4", "d3", "d2", "h1", "g1", "f1", "e1"],
      c1: ["d2", "b1"],
      h2: ["h3", "h4"], g2: ["g3", "g4"], f2: ["f3", "f4"], c2: ["c3", "c4"], a2: ["a3", "a4"],
    },
    from: "b3",
    to: "b8",
    hint: "There is something faster. The knight on d7 blocks your rook. How could you force it to move?",
  },
  {
    legal: {
      g5: ["d8", "e7", "h6", "f6", "h4", "f4", "e3", "d2"],
      d1: ["d8", "d7", "d6", "d5", "d4", "d3", "d2", "h1", "g1", "f1", "e1"],
      c1: ["d2", "b1"],
      h2: ["h3", "h4"], g2: ["g3", "g4"], f2: ["f3", "f4"], c2: ["c3", "c4"], b2: ["b3", "b4"], a2: ["a3", "a4"],
    },
    from: "d1",
    to: "d8",
    hint: "Look again at the d-file. It is open now, and your bishop already covers d8.",
  },
];

const names: Record<string, string> = { K: "king", Q: "queen", R: "rook", B: "bishop", N: "knight", P: "pawn" };
const squares = [8, 7, 6, 5, 4, 3, 2, 1].flatMap((r) => [..."abcdefgh"].map((f) => `${f}${r}`));

function move(board: Board, from: string, to: string): Board {
  const { [from]: piece, ...rest } = board;
  return { ...rest, [to]: piece };
}

const say = {
  start: "White can force checkmate in two moves. What would you play? Tap a white piece, then a square.",
  half: "Good. Black has to take the queen, and the knight has left d7. Now finish it.",
  done: "Checkmate. The queen was worth giving up to move that knight. In lessons we find these moments in your own games.",
};

export default function Position() {
  const [board, setBoard] = useState(start);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState("");
  const [note, setNote] = useState(say.start);
  const current = steps[step];

  function advance() {
    const next = move(board, current.from, current.to);
    setBoard(step === 0 ? move(next, "d7", "b8") : next);
    setNote(step === 0 ? say.half : say.done);
    setStep(step + 1);
    setPicked("");
  }

  function tap(sq: string) {
    if (current.legal[sq]) return setPicked(sq === picked ? "" : sq);
    if (picked === current.from && sq === current.to) return advance();
    setNote(current.hint);
    setPicked("");
  }

  function reset() {
    setBoard(start);
    setStep(0);
    setPicked("");
    setNote(say.start);
  }

  const lastMove = step === 1 ? ["d7", "b8"] : step === 2 ? ["d1", "d8"] : [];

  return (
    <div className="mx-auto w-full max-w-[30rem] lg:mr-0">
      <div className="grid grid-cols-8 overflow-hidden rounded-lg border border-ink/80" role="group" aria-label="Chess position, white to move">
        {squares.map((sq, i) => {
          const dark = (Math.floor(i / 8) + i) % 2 === 1;
          const piece = board[sq];
          const target = Boolean(picked && current?.legal[picked].includes(sq));
          const active = Boolean(current && (current.legal[sq] || target));
          const label = `${piece ? `${piece[0] === "w" ? "White" : "Black"} ${names[piece[1]]}, ` : ""}${sq}`;
          return (
            <button
              key={sq}
              type="button"
              disabled={!active}
              onClick={() => tap(sq)}
              aria-label={target ? `Move to ${label}` : label}
              aria-pressed={current?.legal[sq] ? picked === sq : undefined}
              className={`relative aspect-square focus-visible:z-10 focus-visible:-outline-offset-2 ${
                dark ? "bg-dark-square" : "bg-light-square"
              }`}
            >
              {(picked === sq || lastMove.includes(sq)) && <span className="absolute inset-0 bg-[#f3cf45]/70" />}
              {i % 8 === 0 && (
                <span aria-hidden className="absolute left-1 top-0.5 text-[0.6875rem] leading-4 text-ink/80">{sq[1]}</span>
              )}
              {i >= 56 && (
                <span aria-hidden className="absolute bottom-0 right-1 text-[0.6875rem] leading-4 text-ink/80">{sq[0]}</span>
              )}
              {piece && (
                <svg className="absolute inset-0 h-full w-full" aria-hidden>
                  <use href={`/pieces.svg#${piece}`} />
                </svg>
              )}
              {target && (
                <span
                  className={`absolute rounded-full ${
                    piece ? "inset-0.5 border-4 border-pen/60" : "inset-[36%] bg-pen/60"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* The scoresheet. Moves appear in pen as they are played. */}
      <dl className="mt-4 grid grid-cols-2 gap-x-6 text-sm leading-5" aria-label="Scoresheet">
        {[
          { n: 16, white: step > 0 ? "Qb8+" : "", black: step > 0 ? "Nxb8" : "" },
          { n: 17, white: step > 1 ? "Rd8#" : "", black: "" },
        ].map((row) => (
          <div key={row.n} className="flex h-9 items-end border-b border-ink/50">
            <dt className="w-8 pb-1 tabular-nums text-soft">{row.n}</dt>
            {[row.white, row.black].map((m, i) => (
              <dd
                key={i}
                className={`flex-1 whitespace-nowrap font-pen text-[1.75rem] leading-8 text-pen transition-opacity duration-300 ${m ? "opacity-100" : "opacity-0"}`}
              >
                {m}
              </dd>
            ))}
          </div>
        ))}
      </dl>

      <div className="mt-4 flex items-start gap-3">
        <img
          src="/dibya-at-the-board.webp"
          alt=""
          width={48}
          height={48}
          className="h-12 w-12 shrink-0 rounded-full object-cover object-[45%_20%]"
        />
        <div className="min-h-[6.5rem] sm:min-h-[5.5rem]">
          <p aria-live="polite" className="text-[0.9375rem] leading-6">{note}</p>
          <p className="flex flex-wrap items-center gap-x-3 text-sm leading-5 text-soft">
            Morphy, Paris 1858
            <button type="button" onClick={step < 2 ? advance : reset} className="min-h-11 font-medium text-pen underline underline-offset-4">
              {step < 2 ? "Show the move" : "Start again"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
