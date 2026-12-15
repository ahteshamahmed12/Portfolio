"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

interface NavItem {
  name: string;
  link: string;
}

const NAV_ITEMS: NavItem[] = [
  { name: "Skills", link: "#skills" },
  { name: "Agents", link: "#architecture" },
  { name: "Experience", link: "#experience" },
  { name: "Meblost", link: "#product" },
  { name: "Projects", link: "#projects" },
  { name: "Education", link: "#certificate" },
  { name: "About", link: "#about" },
  { name: "Contact", link: "#contact" },
];

const RESUME_URL = "/Ahtesham_Ahmed_Resume.pdf";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  /* Scroll-spy: highlight the nav item for the section that currently
     crosses a band just below the header. */
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.querySelector(item.link)).filter(
      (el): el is Element => el !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-30% 0px -65% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/70 px-6 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6">
        <a href="#home" className="group flex items-center gap-2.5" onClick={() => setIsMobileMenuOpen(false)}>
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong bg-ink font-mono text-[11px] font-semibold text-canvas transition-transform duration-500 ease-(--ease-smooth) group-hover:rotate-[8deg] group-hover:scale-105">
            AA
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border-2 border-canvas bg-ink" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight text-ink">Ahtesham Ahmed</span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">AI Engineer</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.link;
              return (
                <li key={item.name}>
                  <a
                    href={item.link}
                    aria-current={isActive ? "true" : undefined}
                    className={`group relative block px-3 py-2 text-sm transition-colors duration-200 hover:text-ink ${
                      isActive ? "text-ink" : "text-muted"
                    }`}
                  >
                    {item.name}
                    {/* Underline: grows from the left on hover, stays for the active section */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 -bottom-px h-px origin-left bg-ink transition-transform duration-300 ease-(--ease-smooth) group-hover:scale-x-100 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={RESUME_URL}
            download
            className="btn btn-primary hidden min-h-9 px-4 sm:inline-flex"
          >
            <Download size={14} />
            CV
          </a>

          <button
            type="button"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-line-strong lg:hidden"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <span
              className={`absolute h-px w-4 bg-ink transition-transform duration-200 ${
                isMobileMenuOpen ? "rotate-45" : "-translate-y-1"
              }`}
            />
            <span
              className={`absolute h-px w-4 bg-ink transition-transform duration-200 ${
                isMobileMenuOpen ? "-rotate-45" : "translate-y-1"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Reading progress (CSS scroll timeline; hidden where unsupported) */}
      <span
        aria-hidden="true"
        className="scroll-progress pointer-events-none absolute inset-x-0 -bottom-px h-px bg-ink"
      />

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`-mx-6 border-t border-line bg-canvas/95 px-6 lg:hidden ${isMobileMenuOpen ? "block" : "hidden"}`}
      >
        <ul className="mx-auto max-w-6xl py-2">
          {NAV_ITEMS.map((item, index) => (
            <li key={item.name} className="border-b border-line last:border-b-0">
              <a
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between py-3.5 text-base text-ink"
              >
                {item.name}
                <span className="font-mono text-xs text-faint">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </a>
            </li>
          ))}
          <li className="py-4 sm:hidden">
            <a href={RESUME_URL} download className="btn btn-secondary w-full">
              <Download size={14} />
              Download CV
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
