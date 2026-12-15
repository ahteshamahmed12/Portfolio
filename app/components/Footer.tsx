"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

const LINKS = [
  { name: "GitHub", href: "https://github.com/ahteshamahmed12", external: true },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/ahtesham-ahmed-qadri-a7574125a/", external: true },
  { name: "Email", href: "mailto:ahteshamahmed402@gmail.com", external: false },
  { name: "CV", href: "/Ahtesham_Ahmed_Resume.pdf", external: false },
];

const Footer = () => {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    // Deferred to avoid Next.js "unstable value" prerender error.
    // queueMicrotask satisfies react-hooks/set-state-in-effect.
    queueMicrotask(() => setCurrentYear(new Date().getFullYear()));
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-line px-6">
      {/* Oversized outline wordmark */}
      <p
        aria-hidden="true"
        className="text-outline pointer-events-none mx-auto max-w-6xl select-none pt-12 text-[17vw] font-semibold leading-[0.85] tracking-[-0.06em] lg:text-[11rem]"
      >
        AHTESHAM
      </p>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-base font-semibold tracking-tight text-ink">Ahtesham Ahmed</p>
          <p className="mt-1 font-mono text-xs text-faint">
            © {currentYear} · Agentic AI engineer &amp; full-stack developer
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm">
            {LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="link"
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li>
              <a href="#home" className="link inline-flex items-center gap-1" aria-label="Back to top">
                Top <ArrowUp size={13} />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
