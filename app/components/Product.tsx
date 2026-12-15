import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import CountUp from "./CountUp";

/* Figures come straight from the CV. Keep them in sync with it. */
const FEATURES = [
  "End-to-end ownership: scope, proposal, build and deployment",
  "AI-powered digital workers that take on real business tasks",
  "Production websites averaging 95+ Lighthouse scores",
  "Performance work, such as cutting one client's PostgreSQL query times by 60%",
];

const METRICS = [
  { value: "5+", label: "Production apps" },
  { value: "3", label: "Active clients" },
  { value: "60%", label: "Faster DB queries" },
  { value: "95+", label: "Avg. Lighthouse" },
];

const STACK = ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Redis", "Docker", "Claude & OpenAI Agents"];

const Product = () => (
  <section id="product" className="scroll-mt-16 px-6 py-20 sm:py-28">
    <div className="mx-auto max-w-6xl">
      <SectionHeading
        index="04"
        eyebrow="Meblost"
        title="What I'm building now"
        description="Meblost is my own practice. I build websites and AI-powered digital workers for clients, from scope to deployment."
      />

      <Reveal delay={60} className="mt-12 overflow-hidden rounded-2xl border border-line bg-line">
        <div className="grid grid-cols-1 gap-px lg:grid-cols-2">
          {/* Pitch */}
          <div className="flex flex-col bg-surface p-7 sm:p-10">
            <p className="meta flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Since Jan 2024 · Taking clients
            </p>
            <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-3xl">
              Websites and AI digital workers, built to production.
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Through Meblost I&apos;ve delivered 5+ production applications for
              3 active clients. I own every stage: the scope, the proposal, the
              build and the deployment.
            </p>

            <ul className="mt-7 divide-y divide-line border-y border-line">
              {FEATURES.map((feature, index) => (
                <li key={feature} className="group flex gap-4 py-3 text-sm text-muted transition-colors duration-300 hover:text-ink">
                  <span className="font-mono text-xs leading-5 text-accent-ink transition-transform duration-300 group-hover:translate-x-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
              <a href="#contact" className="btn btn-primary group">
                Start a project
                <ArrowRight size={16} className="transition-transform duration-150 group-hover:translate-x-0.5" />
              </a>
              <a href="#projects" className="btn btn-secondary">
                See related work
              </a>
            </div>
          </div>

          {/* Metrics + stack */}
          <div className="grid grid-cols-2 gap-px">
            {METRICS.map((metric) => (
              <div key={metric.label} className="cell group flex flex-col justify-between gap-8 bg-surface p-6 sm:p-8">
                <p className="label">{metric.label}</p>
                <p className="text-4xl font-semibold tracking-[-0.04em] text-ink transition-transform duration-500 ease-(--ease-smooth) group-hover:-translate-y-1 sm:text-5xl">
                  <CountUp value={metric.value} />
                </p>
              </div>
            ))}
            <div className="col-span-2 bg-sunken p-6 sm:p-8">
              <p className="label">Built with</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {STACK.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Product;
