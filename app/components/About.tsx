import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const FACTS = [
  { label: "Role", value: "Full-stack & agentic AI engineer" },
  { label: "Currently", value: "AfterQuery (Expert Tier) · Meblost" },
  { label: "Studying", value: "BBIT, Virtual University of Pakistan" },
  { label: "Certifying", value: "Agentic AI Engineering, GIAIC" },
  { label: "Based in", value: "Karachi, Pakistan" },
  { label: "Availability", value: "Open to onsite work" },
];

const PRINCIPLES = [
  {
    title: "AI that ships",
    body: "Prototype to production: evaluation, guardrails and cost control, not just a demo notebook.",
  },
  {
    title: "Full ownership",
    body: "Schema, API, interface and deploy. One person accountable for the whole vertical slice.",
  },
  {
    title: "Built to last",
    body: "Typed end to end, observable by default, and easy for the next engineer to pick up.",
  },
];

const About = () => (
  <section id="about" className="scroll-mt-16 px-6 py-20 sm:py-28">
    <div className="mx-auto max-w-6xl">
      <SectionHeading
        index="07"
        eyebrow="About"
        title="The engineer behind the work"
      />

      <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
        {/* Portrait: 3D tilt card with a floating caption */}
        <Reveal className="md:col-span-5 lg:col-span-3">
          <figure className="tilt group relative mx-auto max-w-xs overflow-hidden rounded-2xl border border-line-strong bg-surface p-2 md:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-sunken">
              <Image
                src="/myimage.png"
                alt="Portrait of Ahtesham Ahmed"
                fill
                sizes="(max-width: 768px) 320px, 300px"
                className="object-cover grayscale transition-all duration-700 ease-(--ease-smooth) group-hover:scale-[1.04] group-hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--canvas),transparent_45%)] opacity-80" aria-hidden="true" />
            </div>
            <figcaption className="pop absolute inset-x-5 bottom-5 flex items-center justify-between gap-3">
              <span className="chip">
                <span className="h-1.5 w-1.5 rounded-full bg-ink" aria-hidden="true" />
                Ahtesham Ahmed
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink">Karachi</span>
            </figcaption>
          </figure>
        </Reveal>

        {/* Narrative */}
        <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg md:col-span-7 lg:col-span-5">
          <p>
            I&apos;m <span className="font-medium text-ink">Ahtesham Ahmed</span>, a
            full-stack developer and agentic AI engineer. I founded{" "}
            <span className="font-medium text-ink">Meblost</span>, where I&apos;ve
            delivered 5+ production apps for paying clients. I&apos;m also an
            expert-tier engineer at{" "}
            <span className="font-medium text-ink">AfterQuery</span>.
          </p>
          <p>
            My default stack is Next.js and TypeScript on the front end,
            Python and FastAPI behind it, and PostgreSQL with Redis underneath,
            all shipped with Docker. On the AI side I build agents with the
            OpenAI and Claude Agent SDKs: RAG pipelines, MCP tool use, WhatsApp
            and voice assistants, and the automation glue that connects them to
            everything else.
          </p>
          <p>
            I&apos;ve also spent 6 months teaching AI and web development. I like
            problems that are still fuzzy, where the hard part isn&apos;t the
            code but working out what should actually be built. Then I build it
            properly.
          </p>
        </Reveal>

        {/* Facts table */}
        <Reveal delay={80} className="md:col-span-12 lg:col-span-4">
          <dl className="border-t border-line">
            {FACTS.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-3">
                <dt className="label pt-0.5">{fact.label}</dt>
                <dd className="text-sm text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {/* Principles */}
      <ol className="mt-16 grid grid-cols-1 gap-3 md:grid-cols-3">
        {PRINCIPLES.map((item, index) => (
          <Reveal key={item.title} as="li" delay={index * 60} className="cell tilt overflow-hidden rounded-2xl border border-line bg-surface p-7 hover:border-line-strong">
            <p className="font-mono text-xs text-accent-ink">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-ink">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default About;
