import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

interface Role {
  title: string;
  company: string;
  period: string;
  type: string;
  location: string;
  current?: boolean;
  points: string[];
}

/* Newest first. Current roles lead; among them, the most recently
   started comes first (AfterQuery 2026, then Meblost Jan 2024).
   Completed roles follow. */
const ROLES: Role[] = [
  {
    title: "Full-Stack Engineer, Expert Tier",
    company: "AfterQuery",
    period: "2026 — Present",
    type: "Contract",
    location: "Remote",
    current: true,
    points: [
      "Selected for AfterQuery's expert-tier engineering pool through a competitive technical assessment.",
      "Deliver full-stack engineering and AI-training tasks.",
    ],
  },
  {
    title: "Founder · Full-Stack & AI Agent Developer",
    company: "Meblost",
    period: "Jan 2024 — Present",
    type: "Self-employed",
    location: "Karachi / Remote",
    current: true,
    points: [
      "Delivered 5+ production applications for 3 active clients, owning scope, proposal, build and deployment for websites and AI-powered digital workers.",
      "Cut a client's database query times by 60% by optimizing its PostgreSQL queries.",
      "Shipped frontends averaging 95+ Lighthouse scores.",
    ],
  },
  {
    title: "Full-Stack Developer Intern",
    company: "SoftiQtech",
    period: "Jul 2024 — Aug 2024",
    type: "Internship",
    location: "Karachi",
    points: [
      "Built and shipped live features across the frontend and backend under senior engineer code review.",
    ],
  },
];

const Experience = () => (
  <section id="experience" className="scroll-mt-16 px-6 py-20 sm:py-28">
    <div className="mx-auto max-w-6xl">
      <SectionHeading
        index="03"
        eyebrow="Experience"
        title="Where I've worked"
        description="Client work, contract engineering and an internship. I've owned features from schema design to deployment."
      />

      <ol className="mt-12">
        {ROLES.map((role, index) => (
          <Reveal
            key={`${role.company}-${role.title}`}
            as="li"
            delay={index * 60}
            className="group grid grid-cols-1 gap-4 border-b border-line py-8 first:pt-4 md:grid-cols-12 md:gap-8"
          >
            {/* Meta column */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 md:col-span-3 md:flex-col md:items-start md:gap-1.5">
              <p className="flex items-center gap-2 font-mono text-sm text-ink">
                {role.current && (
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-label="Current role" />
                )}
                {role.period}
              </p>
              <p className="font-mono text-xs text-faint">
                {role.type} · {role.location}
              </p>
            </div>

            {/* Content column */}
            <div className="md:col-span-9">
              <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink transition-transform duration-500 ease-(--ease-smooth) group-hover:translate-x-1.5">
                {role.title}
              </h3>
              <p className="mt-1 text-base font-medium text-accent-ink">
                {role.company}
              </p>
              <ul className="mt-4 space-y-2.5">
                {role.points.map((point) => (
                  <li key={point} className="flex gap-3 text-base leading-relaxed text-muted">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong transition-all duration-500 ease-(--ease-smooth) group-hover:w-5 group-hover:bg-accent" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
