import Reveal from "./Reveal";

interface SectionHeadingProps {
  /** Two-digit section number, e.g. "01". */
  index: string;
  /** Short section name shown in the mono label. */
  eyebrow: string;
  title: string;
  description?: string;
}

/* Editorial heading: a hairline rule, a mono "01 / Section" label in the
   left column, and the headline in the right. Collapses to one column
   on small screens. */
const SectionHeading = ({ index, eyebrow, title, description }: SectionHeadingProps) => (
  <Reveal className="relative grid grid-cols-1 gap-4 pt-5 md:grid-cols-12 md:gap-8">
    {/* Rule draws in from the left when the heading is revealed. */}
    <span className="rule-draw absolute inset-x-0 top-0 h-px bg-ink" aria-hidden="true" />
    <p className="label md:col-span-3 md:pt-2">
      <span className="text-accent-ink">{index}</span> / {eyebrow}
    </p>
    <div className="md:col-span-9">
      <h2 className="text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          {description}
        </p>
      )}
    </div>
  </Reveal>
);

export default SectionHeading;
