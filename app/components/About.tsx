"use client";

import { User, Sparkles, Building2, Rocket } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const FACTS = [
  { label: "Role", value: "AI Engineer" },
  { label: "Company", value: "Level 3 BOS " },
  { label: "Focus", value: "LLM apps & agents" },
  { label: "Based in", value: "Karachi, Pakistan" },
];

const PRINCIPLES = [
  {
    icon: Sparkles,
    title: "AI that ships",
    body: "Prototype to production — evaluation, guardrails and cost control, not just a demo notebook.",
  },
  {
    icon: Building2,
    title: "Full ownership",
    body: "Schema, API, interface and deploy. One person accountable for the whole vertical slice.",
  },
  {
    icon: Rocket,
    title: "Built to last",
    body: "Typed end to end, observable by default, and easy for the next engineer to pick up.",
  },
];

const About = () => (
  <section id="about" className="relative scroll-mt-24 px-6 py-24">
    <div className="mx-auto max-w-6xl">
      <SectionHeading
        eyebrow="About Me"
        icon={User}
        title="The engineer"
        highlight="behind the work"
        description="I build AI-powered products end to end — and I care as much about the interface as the inference."
      />

      <div className="mt-16 grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Narrative */}
        <Reveal direction="left" className="space-y-5 text-sm leading-relaxed text-muted sm:text-base">
          <p>
            I&apos;m <span className="font-semibold text-ink">Ahtesham Ahmed</span>, a
            full-stack AI engineer and AI Engineer at Level 3 BOS{" "}
            <span className="font-semibold text-ink">Meblost</span>. I work where
            product engineering meets applied AI — turning a rough idea into
            something a real team can rely on.
          </p>
          <p>
            My default stack is{" "}
            <span className="text-ink">Next.js</span> and{" "}
            <span className="text-ink">TypeScript</span> on the front end,{" "}
            <span className="text-ink">Python</span> and{" "}
            <span className="text-ink">FastAPI</span> behind it, and{" "}
            <span className="text-ink">Node.JS</span> behind it, and{" "}
            <span className="text-ink">PostgreSQL</span> underneath. On the AI
            side I build agent workflows with the OpenAI and Claude Agent SDKs —
            RAG pipelines, voice and chat assistants, and the automation glue
            that connects them to everything else.
          </p>
          <p>
            I like problems that are still fuzzy: the ones where the hard part
            isn&apos;t the code but working out what should actually be built.
            Then building it properly.
          </p>

          {/* Fact grid */}
          <dl className="grid grid-cols-2 gap-4 pt-3">
            {FACTS.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-line bg-tint px-4 py-3 transition-colors duration-300 hover:border-accent-line"
              >
                <dt className="text-[11px] font-medium uppercase tracking-widest text-faint">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-ink">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Principles */}
        <div className="space-y-4">
          {PRINCIPLES.map((item, index) => (
            <Reveal key={item.title} direction="right" delay={index * 100}>
              <div className="group relative flex gap-4 overflow-hidden rounded-2xl border border-line bg-panel/60 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-accent-line hover:shadow-[0_18px_44px_-24px_var(--accent-glow)]">
                <span className="pointer-events-none absolute inset-y-0 left-0 w-px bg-linear-to-b from-transparent via-accent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-line bg-accent-soft text-accent-2 transition-transform duration-500 group-hover:scale-110">
                  <item.icon size={19} />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
