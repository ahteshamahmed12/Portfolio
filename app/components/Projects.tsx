"use client";

import { FolderGit2, ArrowUpRight, Code } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

interface Project {
  title: string;
  blurb: string;
  stack: string[];
  href: string;
  accent: string;
}

const GITHUB_URL = "https://github.com/ahteshamahmed12";

/* PLACEHOLDER CONTENT — swap these for real repos. Links point at the
   GitHub profile so nothing 404s in the meantime. */
const PROJECTS: Project[] = [
  {
    title: "AI Voice Assistant",
    blurb:
      "Realtime voice agent with streaming STT/TTS, barge-in handling and tool calling over a FastAPI backend.",
    stack: ["Python", "FastAPI", "OpenAI", "WebRTC"],
    href: GITHUB_URL,
    accent: "from-accent to-accent-2",
  },
  {
    title: "RAG Knowledge Platform",
    blurb:
      "Ingestion-to-answer pipeline with chunking, embedding and hybrid retrieval served behind a streaming chat API.",
    stack: ["Next.js", "PostgreSQL", "pgvector", "Claude SDK"],
    href: GITHUB_URL,
    accent: "from-accent-2 to-accent",
  },
  {
    title: "Agent Workflow Engine",
    blurb:
      "Durable multi-step agent runs with retries, human-in-the-loop checkpoints and per-step observability.",
    stack: ["TypeScript", "Node.js", "Redis", "Docker"],
    href: GITHUB_URL,
    accent: "from-accent to-accent-2",
  },
  {
    title: "Analytics Dashboard",
    blurb:
      "Product analytics surface with role-based access, server-side aggregation and sub-second chart filtering.",
    stack: ["Next.js", "TypeScript", "Prisma", "Tailwind"],
    href: GITHUB_URL,
    accent: "from-accent-2 to-accent",
  },
];

const Projects = () => (
  <section id="projects" className="relative scroll-mt-24 px-6 py-24">
    <div className="mx-auto max-w-6xl">
      <SectionHeading
        eyebrow="Featured Work"
        icon={FolderGit2}
        title="Things I've"
        highlight="shipped"
        description="AI products and full-stack systems built end to end — from interface to inference."
      />

      <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <Reveal key={project.title} delay={index * 90} as="article">
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel/60 p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent-line hover:shadow-[0_20px_50px_-24px_var(--accent-glow)]"
            >
              {/* Gradient wash that fades in on hover */}
              <span
                className={`pointer-events-none absolute inset-0 bg-linear-to-br ${project.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-[0.07]`}
              />
              {/* Top hairline highlight */}
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-edge to-transparent" />

              <div className="relative flex items-start justify-between gap-4">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${project.accent} text-on-accent shadow-[0_8px_24px_-10px_var(--accent-glow)]`}
                >
                  <Code size={19} />
                </span>
                <ArrowUpRight
                  size={18}
                  className="mt-1 text-faint transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                />
              </div>

              <h3 className="relative mt-6 text-lg font-semibold text-ink transition-colors duration-300 group-hover:text-accent-2">
                {project.title}
              </h3>
              <p className="relative mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                {project.blurb}
              </p>

              <div className="relative mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-line bg-tint px-2.5 py-1 text-[11px] font-medium tracking-wide text-muted transition-colors duration-300 group-hover:border-accent-line/60 group-hover:text-accent-2"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120} className="mt-12 flex justify-center">
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-3d group inline-flex items-center gap-2 rounded-xl border border-line bg-tint px-7 py-3.5 text-sm font-semibold text-ink transition-colors duration-300 hover:border-accent-line hover:bg-accent-soft"
        >
          <Code size={17} className="text-accent transition-transform duration-300 group-hover:scale-110" />
          See all on GitHub
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </Reveal>
    </div>
  </section>
);

export default Projects;
