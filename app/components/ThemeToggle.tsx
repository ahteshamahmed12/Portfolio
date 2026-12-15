"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

/* The theme lives on <html data-theme>, set before paint by the inline
   script in layout.tsx. This component just mirrors and flips it. */
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};
const getTheme = (): Theme =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";
const getServerTheme = (): Theme => "dark";

const ThemeToggle = () => {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  const toggle = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage blocked: the choice just won't persist */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className="group relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-line-strong text-ink transition-colors duration-300 hover:border-ink"
    >
      <Sun
        size={15}
        className={`absolute transition-all duration-500 ease-(--ease-smooth) ${
          theme === "dark" ? "translate-y-0 rotate-0 opacity-100" : "translate-y-6 rotate-90 opacity-0"
        }`}
      />
      <Moon
        size={15}
        className={`absolute transition-all duration-500 ease-(--ease-smooth) ${
          theme === "light" ? "translate-y-0 rotate-0 opacity-100" : "-translate-y-6 -rotate-90 opacity-0"
        }`}
      />
    </button>
  );
};

export default ThemeToggle;
