"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { AdasFloodPreview } from "@/components/previews/AdasFloodPreview";
import { DeepAsanaPreview } from "@/components/previews/DeepAsanaPreview";
import { LifeTrackPreview } from "@/components/previews/LifeTrackPreview";
import { ModelComparisonPreview } from "@/components/previews/ModelComparisonPreview";
import { SectionHeading } from "@/components/SectionHeading";
import {
  isRealUrl,
  siteContent,
  type ProjectVisualId,
} from "@/data/content";
import { EASE_EDITORIAL } from "@/lib/motion";

function ProjectVisual({ visualId }: { visualId: ProjectVisualId }) {
  switch (visualId) {
    case "deepasana":
      return <DeepAsanaPreview />;
    case "adas-module":
      return <AdasFloodPreview />;
    case "lifetrack":
      return <LifeTrackPreview />;
    case "ml-comparison":
      return <ModelComparisonPreview />;
  }
}

export function ProjectShowcase() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedId, setExpandedId] = useState<string>(
    siteContent.projects[0].id
  );

  const activeProject = siteContent.projects[activeIndex];

  const handleToggle = (idx: number, id: string) => {
    setActiveIndex(idx);
    setExpandedId((current) => (current === id ? "" : id));
  };

  return (
    <section
      id="projects"
      className="hairline-t scroll-mt-20 py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="02"
          eyebrow={siteContent.projectsSection.eyebrow}
          heading={siteContent.projectsSection.heading}
          intro={siteContent.projectsSection.intro}
        />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Left: Numbered editorial index rows */}
          <div className="border-t border-[var(--border-strong)] lg:col-span-7">
            {siteContent.projects.map((project, idx) => {
              const isActive = idx === activeIndex;
              const isExpanded = expandedId === project.id;
              const hasGithub = isRealUrl(project.githubUrl);
              const hasLive = isRealUrl(project.liveUrl);

              return (
                <article
                  key={project.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`border-b border-[var(--border)] transition-colors ${
                    isActive ? "bg-[rgba(239,234,224,0.45)]" : ""
                  }`}
                >
                  <div className="flex flex-col gap-3 px-1 py-6 sm:px-3 sm:py-7">
                    <div className="flex items-start justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => handleToggle(idx, project.id)}
                        onFocus={() => setActiveIndex(idx)}
                        aria-expanded={isExpanded}
                        aria-controls={`project-panel-${project.id}`}
                        className="group flex flex-1 items-baseline gap-4 text-left sm:gap-6"
                      >
                        <span
                          className={`font-mono text-xs tracking-[0.08em] transition-colors ${
                            isActive
                              ? "text-[var(--accent-ink)]"
                              : "text-[var(--text-subtle)]"
                          }`}
                        >
                          {project.index}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-[clamp(1.4rem,2.4vw,2rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-[var(--text)] transition-colors group-hover:text-[var(--accent-ink)]">
                            {project.title}
                          </h3>
                          <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-subtle)]">
                            {project.subtitle}
                          </p>
                        </div>
                        <ChevronDown
                          className={`mt-2 h-4 w-4 shrink-0 text-[var(--text-subtle)] transition-transform duration-300 ${
                            isExpanded
                              ? "rotate-180 text-[var(--accent-ink)]"
                              : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Inline quick links when real URLs exist */}
                    {hasGithub || hasLive ? (
                      <div className="flex flex-wrap items-center gap-3 pl-8 sm:pl-11">
                        {hasGithub ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1 font-mono text-[11px] text-[var(--text)] transition-colors hover:border-[var(--text)] hover:bg-[var(--text)] hover:text-[var(--bg)]"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            GitHub
                            <ArrowUpRight
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                          </a>
                        ) : null}
                        {hasLive ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 bg-[var(--accent)] px-3 py-1 font-mono text-[11px] text-[#faf7f2] transition-colors hover:bg-[var(--accent-ink)]"
                          >
                            Live Demo
                            <ArrowUpRight
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                          </a>
                        ) : null}
                      </div>
                    ) : null}

                    {/* Expandable resume-accurate project details */}
                    <AnimatePresence initial={false}>
                      {isExpanded ? (
                        <motion.div
                          id={`project-panel-${project.id}`}
                          initial={
                            prefersReduced
                              ? false
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            prefersReduced
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: 0.32,
                            ease: EASE_EDITORIAL,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-5 pl-0 pt-4 sm:pl-11">
                            {/* Mobile-only visual preview */}
                            <div className="lg:hidden">
                              <ProjectVisual visualId={project.visualId} />
                            </div>

                            <p className="text-[0.95rem] leading-[1.7] text-[var(--text-muted)]">
                              {project.overview}
                            </p>

                            <ul className="space-y-2.5 border-l-2 border-[var(--accent)] pl-4">
                              {project.highlights.map((bullet) => (
                                <li
                                  key={bullet}
                                  className="text-sm leading-[1.62] text-[var(--text-muted)]"
                                >
                                  {bullet}
                                </li>
                              ))}
                            </ul>

                            <ul
                              className="flex flex-wrap gap-2 pt-1"
                              aria-label={`${project.title} technologies`}
                            >
                              {project.stack.map((tech) => (
                                <li
                                  key={tech}
                                  className="border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]"
                                >
                                  {tech}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right: Sticky interactive preview plate (desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-subtle)]">
                <span>Preview Plate — {activeProject.index}</span>
                <span className="text-[var(--accent-ink)]">
                  {activeProject.title}
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={
                    prefersReduced ? false : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                >
                  <ProjectVisual visualId={activeProject.visualId} />
                </motion.div>
              </AnimatePresence>
              <p className="mt-3 text-xs leading-[1.6] text-[var(--text-subtle)]">
                {activeProject.category}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
