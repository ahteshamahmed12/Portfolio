"use client";

import { Package, Check, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/* PLACEHOLDER CONTENT — replace copy, price and the CTA target with
   the real product details when they're settled. */
const FEATURES = [
  "Realtime voice + chat interface",
  "Pluggable RAG knowledge base",
  "Role-based team workspaces",
  "Usage analytics and cost controls",
];

const METRICS = [
  { value: "99.9%", label: "Uptime target" },
  { value: "<400ms", label: "Median response" },
  { value: "24/7", label: "Agent availability" },
];

const Product = () => (
  <section id="product" className="relative scroll-mt-24 px-6 py-24">
    <div className="mx-auto max-w-6xl">
      <SectionHeading
        eyebrow="Product"
        icon={Package}
        title="What I'm"
        highlight="building now"
        description="An AI assistant platform — the flagship product coming out of Meblost."
      />

      <Reveal delay={80} className="mt-16">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-panel/70 p-8 backdrop-blur-sm sm:p-12">
          {/* Ambient brand glow */}
          <span className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-soft blur-[90px]" />
          <span className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-accent-2/6 blur-[80px]" />
          <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-edge to-transparent" />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Pitch */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent-line bg-accent-soft px-3 py-1 text-[11px] font-medium tracking-wide text-accent-2">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                In development
              </span>

              <h3 className="mt-5 text-2xl font-bold leading-tight text-ink sm:text-3xl">
                An AI assistant your team can actually deploy
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Most AI products stop at a demo. This one is being built for the
                boring parts too — auth, permissions, evaluation, observability
                and spend limits — so it holds up once real users arrive.
              </p>

              <ul className="mt-7 space-y-3">
                {FEATURES.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-muted"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent-line bg-accent-soft text-accent">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="btn-3d group inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-accent to-accent-2 px-7 py-3.5 text-sm font-semibold text-on-accent transition-shadow duration-300 hover:shadow-[0_16px_40px_-16px_var(--accent-glow)]"
                >
                  Join the waitlist
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-tint px-6 py-3.5 text-sm font-semibold text-ink transition-colors duration-300 hover:border-accent-line hover:bg-accent-soft"
                >
                  See related work
                </a>
              </div>
            </div>

            {/* Metrics panel */}
            <div className="flex flex-col justify-center gap-4">
              <div className="grid grid-cols-3 gap-3">
                {METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-line bg-tint px-4 py-5 text-center transition-colors duration-300 hover:border-accent-line"
                  >
                    <p className="bg-linear-to-br from-accent to-accent-2 bg-clip-text text-xl font-bold text-transparent sm:text-2xl">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-[11px] leading-tight text-faint">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Stack strip */}
              <div className="rounded-2xl border border-line bg-tint p-5">
                <p className="text-[11px] font-medium uppercase tracking-widest text-faint">
                  Built with
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Redis"].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-line bg-panel/60 px-2.5 py-1 text-[11px] font-medium text-muted"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Product;
