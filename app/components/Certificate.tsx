import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

interface Credential {
  title: string;
  kind: string;
  issuer: string;
  status: string;
  location: string;
  current?: boolean;
  /* Optional public verification URL. Rows without one render as
     plain text rather than links to nowhere. */
  href?: string;
}

const CREDENTIALS: Credential[] = [
  {
    title: "Agentic AI Engineering Certification",
    kind: "Certification",
    issuer: "GIAIC · Panaversity",
    status: "In progress",
    location: "Karachi",
    current: true,
  },
  {
    title: "Bachelor of Business & Information Technology (BBIT)",
    kind: "Degree",
    issuer: "Virtual University of Pakistan",
    status: "6th semester",
    location: "Pakistan",
    current: true,
  },
];

const Certificate = () => (
  <section id="certificate" className="scroll-mt-16 px-6 py-20 sm:py-28">
    <div className="mx-auto max-w-6xl">
      <SectionHeading
        index="06"
        eyebrow="Education"
        title="Education & credentials"
        description="Formal study and structured programmes, alongside building in production."
      />

      <ul className="mt-12">
        {CREDENTIALS.map((credential, index) => (
          <Reveal
            key={credential.title}
            as="li"
            delay={index * 60}
            className="group grid grid-cols-1 gap-3 border-b border-line py-7 first:pt-4 md:grid-cols-12 md:gap-8"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 md:col-span-3 md:flex-col md:items-start md:gap-1.5">
              <p className="flex items-center gap-2 font-mono text-sm text-ink">
                {credential.current && (
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                )}
                {credential.status}
              </p>
              <p className="font-mono text-xs text-faint">
                {credential.kind} · {credential.location}
              </p>
            </div>

            <div className="md:col-span-9">
              <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink transition-transform duration-500 ease-(--ease-smooth) group-hover:translate-x-1.5">
                {credential.href ? (
                  <a
                    href={credential.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex items-center gap-1.5"
                  >
                    {credential.title}
                    <ArrowUpRight size={16} />
                  </a>
                ) : (
                  credential.title
                )}
              </h3>
              <p className="mt-1 text-base font-medium text-accent-ink">
                {credential.issuer}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default Certificate;
