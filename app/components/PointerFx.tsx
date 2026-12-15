"use client";

import { useEffect } from "react";

/* One document-level listener drives every card hover effect, so
   server components only need a class name:
   - `.cell`  gets --mx / --my (cursor spotlight position)
   - `.tilt`  also gets --rx / --ry (3D tilt toward the cursor)
   Only runs for fine pointers (mouse / trackpad). Tilt is skipped
   under reduced motion. */
const MAX_TILT = 6; // degrees

const PointerFx = () => {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let current: HTMLElement | null = null;
    let frame = 0;
    let lastEvent: PointerEvent | null = null;

    const reset = (el: HTMLElement) => {
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
      el.removeAttribute("data-tilting");
    };

    const apply = () => {
      frame = 0;
      const event = lastEvent;
      if (!event) return;
      const target =
        (event.target as Element | null)?.closest<HTMLElement>(".cell, .tilt") ?? null;

      if (current && current !== target) reset(current);
      current = target;
      if (!target) return;

      const rect = target.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      target.style.setProperty("--mx", `${x}px`);
      target.style.setProperty("--my", `${y}px`);

      if (!reduced && target.classList.contains("tilt")) {
        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;
        target.style.setProperty("--rx", `${(-py * MAX_TILT).toFixed(2)}deg`);
        target.style.setProperty("--ry", `${(px * MAX_TILT).toFixed(2)}deg`);
        target.setAttribute("data-tilting", "true");
      }
    };

    const onMove = (event: PointerEvent) => {
      lastEvent = event;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      if (current) reset(current);
      current = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
};

export default PointerFx;
