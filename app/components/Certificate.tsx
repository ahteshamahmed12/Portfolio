"use client";

import { Award, ExternalLink, BadgeCheck } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

interface Certificate {
  title: string;
  issuer: string;
  year: string;
  href: string;
}

/* PLACEHOLDER CONTENT — replace titles, issuers, years and credential
   links with the real ones. Nothing here is verifiable yet. */
const CERTIFICATES: Certificate[] = [
  {
    title: "Deep Learning Specialization",
    issuer: "DeepLearning.AI",
    year: "2026",
    href: "#certificate",
  },
  {
    title: "Machine Learning with Python",
    issuer: "IBM",
    year: "2025",
    href: "#certificate",
  },
  {
    title: "Full-Stack Web Development",
    issuer: "Meta",
    year: "2024",
    href: "#certificate",
  },
  {
    title: "Python ",
    issuer: "CCAA",
    year: "2023",
    href: "#certificate",
  },
  
];

const Certificate = () => (
  <section id="certificate" className="relative scroll-mt-24 px-6 py-24">
    <div className="mx-auto max-w-6xl">
      <SectionHeading
        eyebrow="Credentials"
        icon={Award}
        title="Certifications &"
        highlight="learning"
        description="Structured programmes I've completed alongside building in production."
      />

      <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CERTIFICATES.map((certificate, index) => (
          <Reveal key={certificate.title} delay={index * 80}>
            <a
              href={certificate.href}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel/60 p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent-line hover:shadow-[0_18px_44px_-24px_var(--accent-glow)]"
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-edge to-transparent" />

              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-line bg-accent-soft text-accent-2 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <Award size={19} />
                </span>
                <span className="rounded-lg border border-line bg-tint px-2 py-0.5 text-[11px] font-medium text-faint">
                  {certificate.year}
                </span>
              </div>

              <h3 className="mt-5 text-sm font-semibold leading-snug text-ink transition-colors duration-300 group-hover:text-accent-2">
                {certificate.title}
              </h3>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted">
                <BadgeCheck size={13} className="shrink-0 text-accent" />
                {certificate.issuer}
              </p>

              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-faint transition-colors duration-300 group-hover:text-accent-2">
                View credential
                <ExternalLink
                  size={12}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Certificate;
