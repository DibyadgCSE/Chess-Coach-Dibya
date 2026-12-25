/** Knight mark + wordmark. Inherits text color via currentColor. */
export default function Logo() {
  return (
    <a href="#top" className="inline-flex items-center gap-2">
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden>
        <path
          d="M7 21h10v-2H7v2Zm2-3h6c0-3 .5-4.5-1-7 .8-.3 1.5-1 1.5-2.2 0-1.3-.7-2-1.5-2.8L13 3l-1 1.5L9.5 4 8 6.2c-.9 1-2 2.1-2 3.8 0 1.4.6 2.4 1.4 3.2C6.2 14.5 7 16 7 18h2Z"
          fill="currentColor"
        />
      </svg>
      <span className="whitespace-nowrap font-display text-base font-medium leading-none sm:text-lg">Chess Coach Dibya</span>
    </a>
  );
}
