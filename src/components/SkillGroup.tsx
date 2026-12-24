import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { WalkingRobot } from "@/components/WalkingRobot";
import { siteContent } from "@/data/content";

export function SkillGroup() {
  return (
    <section
      id="skills"
      className="hairline-t relative scroll-mt-20 overflow-x-clip py-20 sm:py-28 lg:py-36"
    >
      <WalkingRobot />
      <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="04"
          eyebrow={siteContent.skillsSection.eyebrow}
          heading={siteContent.skillsSection.heading}
          intro={siteContent.skillsSection.intro}
        />

        <div className="mt-14 border-t border-[var(--border-strong)] lg:mt-16">
          {siteContent.skillGroups.map((group, idx) => (
            <Reveal
              key={group.id}
              delay={idx * 0.04}
              className="grid grid-cols-1 gap-4 border-b border-[var(--border)] py-6 transition-colors hover:bg-[rgba(239,234,224,0.45)] sm:px-2 lg:grid-cols-12 lg:items-baseline lg:gap-10"
            >
              <div className="flex items-baseline gap-4 lg:col-span-4">
                <span className="font-mono text-xs text-[var(--accent-ink)]">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--text)]">
                  {group.category}
                </h3>
              </div>

              <ul
                className="flex flex-wrap gap-2 lg:col-span-8"
                aria-label={`${group.category} skills`}
              >
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-ink)]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* Short "How I work" block — existing editorial style */}
        <Reveal
          delay={0.12}
          className="mt-16 border-t border-[var(--border-strong)] pt-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                {siteContent.howIWork.label}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-9">
              {siteContent.howIWork.principles.map((item) => (
                <div
                  key={item.index}
                  className="border-l border-[var(--border-strong)] pl-4"
                >
                  <span className="font-mono text-[11px] text-[var(--accent-ink)]">
                    {item.index}
                  </span>
                  <h3 className="mt-1.5 text-base font-semibold tracking-[-0.015em] text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-[1.62] text-[var(--text-muted)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
