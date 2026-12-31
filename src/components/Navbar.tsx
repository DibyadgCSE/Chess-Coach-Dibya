import { useState } from "react";
import { Menu, X } from "lucide-react";
import Wordmark from "./Wordmark";

const links = [
  { href: "#results", label: "Results" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#reviews", label: "Reviews" },
  { href: "#programs", label: "Programs" },
  { href: "#about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="on-forest fixed inset-x-0 top-0 z-50 bg-forest text-chalk">
      <nav className="wrap flex h-16 items-center justify-between gap-2" aria-label="Main">
        <Wordmark />

        <div className="flex items-center gap-2 lg:gap-8">
          <ul className="hidden items-center gap-8 text-[0.9375rem] lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="underline-offset-8 hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="btn hidden min-h-11 gap-1 bg-gold px-4 text-sm text-ink hover:bg-gold-light min-[375px]:inline-flex sm:px-4 sm:text-[0.9375rem]"
          >
            Apply<span className="hidden sm:inline">for coaching</span>
          </a>
          <button
            type="button"
            className="-mr-2 grid h-11 w-11 place-items-center rounded-lg lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="wrap flex flex-col border-y border-chalk/15 py-2 lg:hidden">
          {[...links, { href: "#contact", label: "Apply for coaching" }].map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="flex h-12 items-center text-lg">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
