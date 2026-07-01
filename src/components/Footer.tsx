import { Mail } from "lucide-react";
import Logo from "./Logo";
import { site } from "../data/site";

const socialLinks = [
  { label: "Chess.com", href: site.socials.chesscom },
  { label: "Lichess", href: site.socials.lichess },
  { label: "YouTube", href: site.socials.youtube },
  { label: "Instagram", href: site.socials.instagram },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ivory-deep/50">
      <div className="container-px mx-auto flex max-w-6xl flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Personal chess coaching for players who are serious about getting
            better — one focused idea at a time.
          </p>
        </div>

        <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Play &amp; follow</p>
            <ul className="mt-4 space-y-2.5">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink-soft transition-colors hover:text-forest"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Get in touch</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-forest"
            >
              <Mail className="h-4 w-4" />
              {site.email}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-px mx-auto flex max-w-6xl flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.brand}. All rights reserved.</p>
          <p>Made with focus, one move at a time.</p>
        </div>
      </div>
    </footer>
  );
}
