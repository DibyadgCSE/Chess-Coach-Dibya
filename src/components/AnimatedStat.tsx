import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

interface AnimatedStatProps {
  value: string;
  label: string;
}

/**
 * Animates the numeric portion of a stat (e.g. "4,800+") counting up once in view.
 * Falls back gracefully to the static value if there's no number to animate.
 */
export default function AnimatedStat({ value, label }: AnimatedStatProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState("0");

  // Split into prefix / number / suffix so symbols like "+" and "," survive.
  const match = value.match(/^(\D*)([\d,]+)(\D*)$/);
  const prefix = match?.[1] ?? "";
  const numeric = match ? Number(match[2].replace(/,/g, "")) : NaN;
  const suffix = match?.[3] ?? "";

  useEffect(() => {
    if (!inView || isNaN(numeric)) return;
    const controls = animate(0, numeric, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v).toLocaleString()),
    });
    return () => controls.stop();
  }, [inView, numeric]);

  return (
    <span ref={ref} className="tabular-nums">
      {isNaN(numeric) ? value : `${prefix}${display}${suffix}`}
      <span className="sr-only">{label}</span>
    </span>
  );
}
