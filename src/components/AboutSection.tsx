import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { siteContent } from "@/data/content";

export function AboutSection() {
  return (
    <section
      id="about"
      className="hairline-t scroll-mt-20 py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="01"
          eyebrow={siteContent.about.eyebrow}
          heading={siteContent.about.heading}
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3">
            <Reveal>
              <p className="font-mono text-[11px] uppercase leading-[1.7] tracking-[0.12em] text-[var(--text-subtle)]">
                Profile Summary
                <br />
                Early-Career AI / ML
              </p>
            </Reveal>
          </div>

          <div className="space-y-6 lg:col-span-5">
            {siteContent.about.paragraphs.map((paragraph, idx) => (
              <Reveal key={idx} delay={0.06 * idx}>
                <p
                  className={
                    idx === 0
                      ? "text-lg leading-[1.68] text-[var(--text)]"
                      : "text-[0.98rem] leading-[1.76] text-[var(--text-muted)]"
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={0.14}>
              <dl className="divide-y divide-[var(--border)] border-y border-[var(--border-strong)]">
                {siteContent.about.focusAreas.map((item) => (
                  <div key={item.label} className="py-5">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                      {item.label}
                    </dt>
                    <dd className="mt-2 text-sm font-medium leading-[1.55] text-[var(--text)]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
