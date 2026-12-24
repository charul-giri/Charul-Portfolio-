import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { siteContent } from "@/data/content";

export function Timeline() {
  return (
    <section
      id="experience"
      className="hairline-t scroll-mt-20 py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="03"
          eyebrow={siteContent.experienceSection.eyebrow}
          heading={siteContent.experienceSection.heading}
        />

        <div className="mt-14 grid grid-cols-1 gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Experience Timeline (newest first) */}
          <div className="lg:col-span-7">
            <div className="border-b border-[var(--border-strong)] pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
              Internship History
            </div>

            <div className="relative mt-8 space-y-10 border-l border-[var(--border-strong)] pl-6 sm:pl-8">
              {siteContent.experience.map((item, idx) => (
                <Reveal key={item.id} delay={0.07 * idx} className="relative">
                  <span
                    className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 border sm:-left-[37px] ${
                      idx === 0
                        ? "border-[var(--accent)] bg-[var(--accent)]"
                        : "border-[var(--text)] bg-[var(--bg)]"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[1.35rem] font-semibold leading-[1.2] tracking-[-0.024em] text-[var(--text)] sm:text-2xl">
                      {item.role}
                    </h3>
                    <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--accent-ink)]">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[var(--text-subtle)]">
                    {item.company}
                    {item.workMode ? ` · ${item.workMode}` : ""}
                  </p>

                  <p className="mt-4 max-w-2xl text-[0.95rem] leading-[1.72] text-[var(--text-muted)]">
                    {item.narrative}
                  </p>

                  <ul
                    className="mt-5 flex flex-wrap gap-2"
                    aria-label={`Tools used at ${item.company}`}
                  >
                    {item.tools.map((tool) => (
                      <li
                        key={tool}
                        className="border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>

            {/* Currently block */}
            <Reveal delay={0.14} className="mt-12 border-t border-[var(--border)] pt-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                Currently
              </div>
              <dl className="mt-3 space-y-2 text-sm leading-[1.7] text-[var(--text-muted)]">
                {siteContent.currently.map((item) => (
                  <div key={item.label} className="flex flex-wrap gap-x-2">
                    <dt className="font-medium text-[var(--text)]">
                      {item.label}:
                    </dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Education + Courses & Achievements */}
          <div className="space-y-12 lg:col-span-5">
            <div>
              <div className="border-b border-[var(--border-strong)] pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                Education
              </div>

              <div className="divide-y divide-[var(--border)]">
                {siteContent.education.map((edu, idx) => (
                  <Reveal
                    key={edu.id}
                    delay={0.08 + idx * 0.06}
                    className="py-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.1em]">
                      <span className="text-[var(--text)]">
                        {edu.degree}
                        {edu.note ? ` (${edu.note})` : ""}
                      </span>
                      <span className="text-[var(--accent-ink)]">
                        {edu.period}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold leading-[1.3] tracking-[-0.015em] text-[var(--text)]">
                      {edu.field}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                      {edu.institution}, {edu.location}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <div className="border-b border-[var(--border-strong)] pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                Courses &amp; Achievements
              </div>

              <ul className="divide-y divide-[var(--border)]">
                {siteContent.credentials.map((item, idx) => (
                  <Reveal key={item.id} delay={0.1 + idx * 0.05}>
                    <li className="flex items-start justify-between gap-4 py-4">
                      <div>
                        <p className="text-sm font-semibold text-[var(--text)]">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-sm leading-[1.55] text-[var(--text-muted)]">
                          {item.detail}
                        </p>
                      </div>
                      {item.year ? (
                        <span className="shrink-0 font-mono text-xs text-[var(--text-subtle)]">
                          {item.year}
                        </span>
                      ) : null}
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
