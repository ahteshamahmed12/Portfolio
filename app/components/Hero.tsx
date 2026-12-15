import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import CountUp from "./CountUp";
import NeuralSphere from "./NeuralSphere";

const LINKEDIN_URL = "https://www.linkedin.com/in/ahtesham-ahmed-qadri-a7574125a/";
const GITHUB_URL = "https://github.com/ahteshamahmed12";
const RESUME_URL = "/Ahtesham_Ahmed_Resume.pdf";

/* Headline figures, all taken from the CV. */
const STATS = [
  { value: "5+", label: "Production apps shipped for clients" },
  { value: "3", label: "Active clients at Meblost" },
  { value: "60%", label: "Faster DB queries for a client" },
  { value: "6 mo", label: "Teaching AI & web development" },
];

/* Capability chips floating around the 3D globe. Positions are
   percentages of the scene box. */
const CHIPS = [
  { text: "RAG · pgvector", pos: "left-[2%] top-[18%]", d: 0 },
  { text: "MCP tool servers", pos: "right-[0%] top-[10%]", d: 900 },
  { text: "Claude Agent SDK", pos: "right-[4%] bottom-[24%]", d: 1800 },
  { text: "Voice & WhatsApp agents", pos: "left-[0%] bottom-[12%]", d: 2700 },
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const Hero = () => (
  <section id="home" className="relative px-6 pb-16 pt-10 sm:pt-14 lg:pb-24 lg:pt-16">
    <div className="mx-auto max-w-6xl">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
        {/* Intro */}
        <div className="relative z-10 lg:col-span-7">
          <p className="enter inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/60 px-3 py-1.5 font-mono text-xs text-muted backdrop-blur">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-50 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ink" />
            </span>
            Available for onsite work · Karachi, PK
          </p>

          <p className="enter mt-8 font-mono text-sm text-faint" style={delay(60)}>
            <span className="text-ink">~/</span>ahtesham-ahmed <span className="text-ink">$</span> whoami
          </p>

          <h1 className="mt-3 text-5xl font-semibold leading-[0.95] tracking-[-0.05em] text-ink sm:text-7xl lg:text-[5.5rem]">
            <span className="rise-mask">
              <span className="rise" style={delay(120)}>Agentic AI</span>
            </span>
            <span className="rise-mask">
              <span className="rise" style={delay(220)}>
                <span className="shimmer">Engineer.</span>
              </span>
            </span>
          </h1>

          <p className="enter mt-6 text-lg font-medium tracking-tight text-ink sm:text-xl" style={delay(320)}>
            Ahtesham Ahmed <span className="text-faint">— full-stack developer building LLM systems that ship.</span>
          </p>

          <p className="enter mt-4 max-w-xl text-base leading-relaxed text-muted" style={delay(400)}>
            I design and deploy production AI end to end: Claude and OpenAI
            agents with RAG, tool use and MCP, served by FastAPI and Python
            backends and fronted by Next.js and TypeScript. I own a feature
            from schema design to deployment.
          </p>

          <div className="enter mt-9 flex flex-col gap-3 sm:flex-row sm:items-center" style={delay(480)}>
            <a href="#projects" className="btn btn-primary group">
              View projects
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href={RESUME_URL} download className="btn btn-secondary group">
              <Download size={15} className="transition-transform duration-300 group-hover:translate-y-0.5" />
              Download CV
            </a>
          </div>

          <p className="enter mt-7 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-faint" style={delay(560)}>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link group inline-flex items-center gap-1">
              LinkedIn
              <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="link group inline-flex items-center gap-1">
              GitHub
              <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <span className="hidden sm:inline">Founder, Meblost · Expert Tier, AfterQuery</span>
          </p>
        </div>

        {/* 3D scene */}
        <div className="enter relative mx-auto aspect-square w-full max-w-md lg:col-span-5 lg:max-w-none" style={delay(200)}>
          {/* Concentric guide circles behind the globe */}
          <div className="pointer-events-none absolute inset-[6%] rounded-full border border-dashed border-line-strong spin-slow" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-[20%] rounded-full border border-line" aria-hidden="true" />
          <NeuralSphere className="absolute inset-0" />
          {CHIPS.map((chip) => (
            <span key={chip.text} className={`chip float absolute hidden sm:inline-flex ${chip.pos}`} style={delay(chip.d)} aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-ink" />
              {chip.text}
            </span>
          ))}
          <p className="absolute bottom-0 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.2em] text-faint" aria-hidden="true">
            Move your cursor
          </p>
        </div>
      </div>

      {/* Stat strip */}
      <dl className="enter mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-line gap-px lg:mt-16 lg:grid-cols-4" style={delay(650)}>
        {STATS.map((stat) => (
          <div key={stat.label} className="cell group flex flex-col-reverse justify-end gap-2 bg-surface p-5 sm:p-6">
            <dt className="font-mono text-xs leading-snug text-faint transition-colors duration-300 group-hover:text-muted">
              {stat.label}
            </dt>
            <dd className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
              <CountUp value={stat.value} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Hero;
