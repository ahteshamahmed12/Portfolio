"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  /** Display value such as "5+", "60%", "6 mo". The leading integer counts up; the rest is kept as a suffix. */
  value: string;
  duration?: number;
  className?: string;
}

/* Counts the leading number up from zero the first time it scrolls into
   view. The server renders the final value, so it is correct without JS
   and for screen readers; the animated digits are aria-hidden. */
const CountUp = ({ value, duration = 1400, className = "" }: CountUpProps) => {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : value;
  const hasNumber = match !== null;

  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !hasNumber) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        // easeOutExpo: fast start, gentle landing.
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        setCurrent(Math.round(target * eased));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        run();
      },
      { threshold: 0.6 }
    );
    queueMicrotask(() => setCurrent(0));
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, duration, hasNumber]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {current === null ? target : current}
        {suffix}
      </span>
    </span>
  );
};

export default CountUp;
