import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

interface Project {
  title: string;
  kind: string;
  blurb: string;
  stack: string[];
  href: string;
  /* Key figures, shown only on the featured cell. */
  highlights?: { value: string; label: string }[];
}

const GITHUB_URL = "https://github.com/ahteshamahmed12";

/* Featured project first, then the rest newest first (ordered by repo
   creation date; the WhatsApp agent has no public repo, so it keeps
   its CV position between the other two). */
const FEATURED: Project = {
  title: "Project Management SaaS",
  kind: "Full-stack SaaS",
  blurb:
    "A Jira/Asana-style platform for planning projects, sprints and reporting, with a real-time Kanban board (drag-and-drop ordering and WebSocket notifications). FastAPI, PostgreSQL, Redis and Nginx are containerized with Docker Compose for one-command deployment.",
  highlights: [
    { value: "30+", label: "REST endpoints" },
    { value: "10", label: "SQLAlchemy models" },
    { value: "JWT", label: "Auth + role-based access" },
    { value: "Live", label: "WebSocket Kanban board" },
  ],
  stack: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Redis", "Docker"],
  href: `${GITHUB_URL}/project-managment-system-Saas`,
};

const PROJECTS: Project[] = [
  {
    title: "AI Code Review Assistant",
    kind: "AI developer tool",
    blurb:
      "A mentor-style review tool that takes developers through goal → architecture → implementation → tests, and ends with a production-readiness score.",
    stack: ["Claude API", "Prompt Engineering"],
    href: `${GITHUB_URL}/AI-code-Assistant`,
  },
  {
    title: "WhatsApp AI Booking Agent",
    kind: "Agentic AI",
    blurb:
      "A tool-using Claude agent on the WhatsApp Business Cloud API that books hospital appointments and writes confirmed bookings straight to Postgres. A pgvector RAG pipeline and Redis session memory keep context across multi-turn conversations.",
    stack: ["Claude Agent", "FastAPI", "Supabase", "pgvector", "Redis"],
    // No public repo yet, so this links to the profile instead of a 404.
    href: GITHUB_URL,
  },
  {
    title: "Todo Chatbot with MCP",
    kind: "AI backend",
    blurb:
      "A chatbot backend built on the Model Context Protocol, with pluggable OpenAI/Gemini providers and WebSocket streaming.",
    stack: ["FastAPI", "SQLModel", "MCP", "OpenAI", "Gemini"],
    href: `${GITHUB_URL}/hackathon2-phase3`,
  },
];

const Stack = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-1.5">
    {items.map((tech) => (
      <li key={tech} className="tag">
        {tech}
      </li>
    ))}
  </ul>
);

const Projects = () => (
  <section id="projects" className="scroll-mt-16 px-6 py-20 sm:py-28">
    <div className="mx-auto max-w-6xl">
      <SectionHeading
        index="05"
        eyebrow="Projects"
        title="Selected work"
        description="AI products and full-stack systems, built end to end from the interface to the inference."
      />

      <Reveal delay={60} className="mt-12">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {/* Featured: wide cell */}
          <a
            href={FEATURED.href}
            target="_blank"
            rel="noopener noreferrer"
            className="cell tilt group grid grid-cols-1 gap-8 overflow-hidden rounded-2xl border border-line bg-surface bg-[radial-gradient(ellipse_at_bottom_right,var(--raised),var(--surface)_55%)] p-7 hover:border-line-strong sm:p-10 md:col-span-3 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-7">
              <p className="label">
                <span className="text-accent-ink">01</span> · Featured · {FEATURED.kind}
              </p>
              <h3 className="pop mt-4 flex items-start gap-2 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
                {FEATURED.title}
                <ArrowUpRight
                  size={22}
                  className="mt-1.5 shrink-0 text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ink"
                />
              </h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                {FEATURED.blurb}
              </p>
              <div className="mt-6">
                <Stack items={FEATURED.stack} />
              </div>
            </div>

            <dl className="pop grid grid-cols-2 self-end overflow-hidden rounded-xl border-l border-t border-line lg:col-span-5">
              {FEATURED.highlights?.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col-reverse justify-end gap-1 border-b border-r border-line bg-canvas/40 p-4 sm:p-5"
                >
                  <dt className="font-mono text-xs text-faint">{item.label}</dt>
                  <dd className="text-2xl font-semibold tracking-[-0.03em] text-ink">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </a>

          {/* Remaining projects */}
          {PROJECTS.map((project, index) => (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="cell tilt group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-7 hover:border-line-strong"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="label">
                  <span className="text-accent-ink">{String(index + 2).padStart(2, "0")}</span> · {project.kind}
                </p>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ink"
                />
              </div>
              <h3 className="pop mt-4 text-xl font-semibold tracking-[-0.02em] text-ink">
                {project.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {project.blurb}
              </p>
              <div className="mt-6">
                <Stack items={project.stack} />
              </div>
            </a>
          ))}
        </div>
      </Reveal>

      <div className="mt-8 flex justify-end">
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="link inline-flex items-center gap-1 font-mono text-sm"
        >
          All repositories on GitHub <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  </section>
);

export default Projects;
