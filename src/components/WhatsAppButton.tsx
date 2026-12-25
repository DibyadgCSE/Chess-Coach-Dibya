import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../data/site";

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  variant?: "solid" | "brass" | "outline" | "ghost";
  className?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight " +
  "px-6 py-3 text-[0.95rem] transition-all duration-300 ease-[var(--ease-out-soft)] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-ivory";

const variants = {
  solid:
    "bg-forest text-ivory hover:bg-forest-light shadow-[0_8px_30px_-12px_rgba(27,58,47,0.6)] hover:-translate-y-0.5",
  // For use on dark forest backgrounds, where "solid" would disappear.
  brass: "bg-brass text-ink hover:bg-brass-light hover:-translate-y-0.5",
  outline:
    "border border-forest/30 text-forest hover:border-forest hover:bg-forest/5",
  ghost: "text-forest hover:text-brass",
};

export default function WhatsAppButton({
  label = "Message me on WhatsApp",
  message,
  variant = "solid",
  className = "",
}: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variants[variant]} ${className}`}
    >
      <MessageCircle className="h-[1.1em] w-[1.1em]" strokeWidth={2} aria-hidden />
      {label}
    </a>
  );
}
