/** Minimal knight mark + wordmark. Inherits text color via currentColor. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`group inline-flex items-center gap-2.5 ${className}`}>
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-forest text-ivory transition-colors duration-300 group-hover:bg-brass group-hover:text-ink">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
          <path
            d="M7 21h10v-2H7v2Zm2-3h6c0-3 .5-4.5-1-7 .8-.3 1.5-1 1.5-2.2 0-1.3-.7-2-1.5-2.8L13 3l-1 1.5L9.5 4 8 6.2c-.9 1-2 2.1-2 3.8 0 1.4.6 2.4 1.4 3.2C6.2 14.5 7 16 7 18h2Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className="font-display text-lg font-medium leading-none tracking-tight">
        Chess&nbsp;Coach
        <span className="text-brass"> Dibya</span>
      </span>
    </a>
  );
}
