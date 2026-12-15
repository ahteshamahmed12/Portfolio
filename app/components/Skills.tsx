import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

interface Category {
  title: string;
  description: string;
  tools: string[];
  /* Bento placement on the 6-column desktop grid. */
  span: string;
  featured?: boolean;
}

const CATEGORIES: Category[] = [
  {
    title: "Agentic AI",
    description:
      "Autonomous, tool-using agents in production: retrieval, memory, MCP tool servers, and voice and chat channels.",
    tools: [
      "OpenAI Agents SDK",
      "Claude Agent SDK",
      "LangChain",
      "LangGraph",
      "CrewAI",
      "MCP",
      "RAG",
      "Voice Agents",
      "Prompt Engineering",
    ],
    span: "md:col-span-2 lg:col-span-4 lg:row-span-2",
    featured: true,
  },
  {
    title: "Languages",
    description: "What everything else is written in.",
    tools: ["Python", "TypeScript", "JavaScript", "SQL"],
    span: "lg:col-span-2",
  },
  {
    title: "Frontend",
    description: "Fast, typed interfaces.",
    tools: ["Next.js", "React", "Tailwind CSS", "Vite", "Figma", "Sanity", "Stripe"],
    span: "lg:col-span-2",
  },
  {
    title: "Backend",
    description: "APIs, auth and background work behind the product.",
    tools: [
      "FastAPI",
      "SQLAlchemy",
      "SQLModel",
      "Pydantic",
      "REST APIs",
      "WebSockets",
      "Celery",
      "JWT & RBAC Auth",
      "Microservices",
    ],
    span: "lg:col-span-3",
  },
  {
    title: "Data & DevOps",
    description: "Storage, vector search and the pipeline that ships it.",
    tools: [
      "PostgreSQL",
      "pgvector",
      "Supabase",
      "Redis",
      "Docker",
      "Docker Compose",
      "GitHub Actions (CI/CD)",
      "Nginx",
      "Vercel",
    ],
    span: "lg:col-span-3",
  },
  {
    title: "Integrations & Tooling",
    description: "Connecting agents to the platforms teams already use.",
    tools: [
      "n8n",
      "Twilio",
      "SIP / Asterisk",
      "Gemini API",
      "Google Sheets API",
      "Google Calendar API",
      "Gmail API",
      "Facebook API",
      "LinkedIn API",
      "Git & GitHub",
      "Swagger / OpenAPI",
      "Postman",
    ],
    span: "md:col-span-2 lg:col-span-4",
  },
  {
    title: "Domains",
    description: "Where I've shipped.",
    tools: ["AI for productivity", "Industrial solutions", "Healthcare", "Agencies"],
    span: "md:col-span-2 lg:col-span-2",
  },
];

const Skills = () => (
  <section id="skills" className="scroll-mt-16 px-6 py-20 sm:py-28">
    <div className="mx-auto max-w-6xl">
      <SectionHeading
        index="01"
        eyebrow="Skills"
        title="The stack I build with"
        description="What I use to design, ship and scale production AI systems, from the interface down to the infrastructure."
      />

      {/* Bento of floating cards: each tilts toward the cursor and
          carries a spotlight (see PointerFx + .tilt/.cell). */}
      <Reveal delay={60} className="mt-12">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-6">
          {CATEGORIES.map((category) => (
            <div
              key={category.title}
              className={`cell tilt group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 hover:border-line-strong sm:p-7 ${category.span} ${
                category.featured ? "bg-[radial-gradient(ellipse_at_top_right,var(--raised),var(--surface)_60%)]" : ""
              }`}
            >
              {category.featured && (
                <span className="pop mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-line-strong px-2.5 py-1 font-mono text-[11px] text-ink">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink motion-reduce:animate-none" aria-hidden="true" />
                  Core focus
                </span>
              )}
              <div className="pop flex items-baseline justify-between gap-4">
                <h3
                  className={`font-semibold tracking-[-0.02em] text-ink ${
                    category.featured ? "text-2xl sm:text-3xl" : "text-lg"
                  }`}
                >
                  {category.title}
                </h3>
                <span className="label shrink-0 transition-colors duration-300 group-hover:text-ink">
                  {String(category.tools.length).padStart(2, "0")}
                </span>
              </div>
              <p
                className={`mt-2 text-sm leading-relaxed text-muted ${
                  category.featured ? "max-w-md sm:text-base" : ""
                }`}
              >
                {category.description}
              </p>

              <ul className={`flex flex-wrap gap-1.5 ${category.featured ? "mt-auto pt-10" : "mt-5"}`}>
                {category.tools.map((tool) => (
                  <li
                    key={tool}
                    className={`tag ${
                      category.featured ? "border-line-strong px-2.5 py-1.5 text-sm text-ink" : ""
                    }`}
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

export default Skills;
