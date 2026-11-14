import type { LucideIcon } from "lucide-react";
import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  icon: LucideIcon;
  title: string;
  highlight: string;
  description?: string;
}

const SectionHeading = ({
  eyebrow,
  icon: Icon,
  title,
  highlight,
  description,
}: SectionHeadingProps) => (
  <Reveal className="flex flex-col items-center text-center">
    <span className="inline-flex items-center gap-2 rounded-full border border-accent-line bg-accent-soft px-4 py-1.5 text-xs font-medium tracking-wide text-accent-2">
      <Icon size={13} className="animate-pulse" />
      {eyebrow}
    </span>
    <h2 className="mt-6 text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-5xl">
      {title}{" "}
      <span className="bg-linear-to-r from-accent via-accent-2 to-accent bg-clip-text text-transparent">
        {highlight}
      </span>
    </h2>
    {description && (
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
        {description}
      </p>
    )}
  </Reveal>
);

export default SectionHeading;
