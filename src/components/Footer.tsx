import Wordmark from "./Wordmark";
import { site } from "../data/site";

const socialLinks = [
  { label: "Chess.com", href: site.socials.chesscom },
  { label: "Lichess", href: site.socials.lichess },
  { label: "YouTube", href: site.socials.youtube },
  { label: "Instagram", href: site.socials.instagram },
  { label: "Facebook", href: site.socials.facebook },
];

export default function Footer() {
  return (
    <footer className="on-forest border-t border-chalk/15 bg-forest text-chalk">
      <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <Wordmark />
        <ul className="flex flex-wrap gap-x-8 text-[0.9375rem]">
          {socialLinks.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-sm text-chalk-soft">
          © {new Date().getFullYear()} {site.brand}
        </p>
      </div>
    </footer>
  );
}
