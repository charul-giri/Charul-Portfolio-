import { Reveal } from "@/components/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  intro?: string;
  index: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  heading,
  intro,
  index,
  className = "",
}: SectionHeadingProps) {
  return (
    <Reveal className={`grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10 ${className}`}>
      <div className="flex items-baseline gap-3 lg:col-span-3 lg:pt-2">
        <span className="font-mono text-sm font-medium tracking-[0.06em] text-[var(--accent-ink)]">
          ({index})
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-subtle)]">
          {eyebrow}
        </span>
      </div>

      <div className="lg:col-span-9">
        <h2 className="text-[clamp(2rem,4.4vw,3.55rem)] font-semibold leading-[1.03] tracking-[-0.034em] text-[var(--text)]">
          {heading}
        </h2>
        {intro ? (
          <p className="mt-5 max-w-2xl text-base leading-[1.72] text-[var(--text-muted)] sm:text-[1.0625rem]">
            {intro}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
