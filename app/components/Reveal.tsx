"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

/* Offsets are one axis only, so the browser can compose the whole
   entrance on the compositor — no `will-change` needed up front,
   and no layout thrash on scroll. */
const OFFSET: Record<Direction, string> = {
  up: "translate3d(0, 12px, 0)",
  down: "translate3d(0, -12px, 0)",
  left: "translate3d(-12px, 0, 0)",
  right: "translate3d(12px, 0, 0)",
  none: "translate3d(0, 0, 0)",
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
  as?: "div" | "li" | "article" | "section";
}

const Reveal = ({
  children,
  className = "",
  delay = 0,
  direction = "up",
  as: Tag = "div",
}: RevealProps) => {
  const ref = useRef<HTMLElement>(null);

  // Starts false on both the server and the first client render so the
  // markup matches; the effect decides whether to reveal immediately.
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Reduced-motion: reveal at once, never replay the entrance.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      queueMicrotask(() => setShown(true));
      return;
    }

    // Already above the fold on load (deep link / restored scroll):
    // paint it revealed rather than replaying the entrance.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
      queueMicrotask(() => setShown(true));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        // Once revealed there is nothing left to watch. Disconnecting
        // is what keeps this free on pages with hundreds of elements.
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={className}
      data-shown={shown}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translate3d(0, 0, 0)" : OFFSET[direction],
        transition: shown
          ? `opacity 500ms cubic-bezier(0.23, 1, 0.32, 1) ${delay}ms, transform 500ms cubic-bezier(0.23, 1, 0.32, 1) ${delay}ms`
          : "none",
      }}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
