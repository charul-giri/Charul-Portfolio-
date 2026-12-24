"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { EditorialMotif } from "@/components/EditorialMotif";
import { isRealUrl, siteContent } from "@/data/content";
import { EASE_EDITORIAL } from "@/lib/motion";

export function Hero() {
  const prefersReduced = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current !== 0) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const hasGithub = isRealUrl(siteContent.contact.githubUrl);
  const hasLinkedin = isRealUrl(siteContent.contact.linkedinUrl);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    if (rafRef.current !== 0) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      setPointer({ x, y });
    });
  };

  const motionProps = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.68, delay, ease: EASE_EDITORIAL },
        };

  const italicShiftX = prefersReduced ? 0 : (pointer.x - 0.5) * 6;

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden pt-[74px]"
    >
      <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8 lg:px-12">
        {/* Editorial drafting coordinate rule */}
        <motion.div
          {...motionProps(0.02)}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-subtle)]"
        >
          <span className="font-medium text-[var(--text)]">
            {siteContent.profile.displayName}
          </span>
          <div className="flex items-center gap-5">
            <span className="hidden tabular-nums md:inline">
              vec [{pointer.x.toFixed(2)}, {pointer.y.toFixed(2)}]
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--accent-ink)]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {siteContent.profile.location}
            </span>
          </div>
        </motion.div>

        {/* Asymmetric two-column editorial spread */}
        <div className="grid grid-cols-1 items-start gap-12 py-14 sm:py-18 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-7">
            <motion.p
              {...motionProps(0.08)}
              className="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-ink)]"
            >
              {siteContent.profile.title}
            </motion.p>

            {/* Oversized editorial headline mixing grotesque + italic serif */}
            <motion.h1
              {...motionProps(0.14)}
              className="text-[clamp(2.85rem,6.5vw,5.65rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-[var(--text)]"
            >
              Building{" "}
              <span
                className="font-editorial inline-block font-normal italic text-[var(--accent)]"
                style={{
                  transform: `translateX(${italicShiftX}px)`,
                  transition: prefersReduced
                    ? "none"
                    : "transform 0.25s ease-out",
                }}
              >
                intelligent
              </span>{" "}
              systems. Turning ideas into{" "}
              <span className="font-editorial font-normal italic">reality.</span>
            </motion.h1>

            <motion.p
              {...motionProps(0.22)}
              className="mt-8 max-w-xl text-base leading-[1.74] text-[var(--text-muted)] sm:text-[1.0625rem]"
            >
              {siteContent.profile.heroIntro}
            </motion.p>

            {/* Sharp editorial actions */}
            <motion.div
              {...motionProps(0.3)}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex h-12 items-center gap-2.5 bg-[var(--text)] px-6 text-sm font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-[#faf7f2]"
              >
                View My Work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={siteContent.profile.resumePath}
                download={siteContent.profile.resumeDownloadName}
                className="inline-flex h-12 items-center gap-2 border border-[var(--border-strong)] bg-transparent px-5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--text)] hover:bg-[var(--bg-elevated)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>

              <a
                href={siteContent.profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-1 px-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-subtle)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent-ink)] hover:decoration-[var(--accent)]"
              >
                View online
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                {hasGithub ? (
                  <a
                    href={siteContent.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile (opens in new tab)"
                    className="inline-flex h-12 items-center gap-2 border border-[var(--border)] px-4 text-sm font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--text)] hover:text-[var(--text)]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                ) : null}

                {hasLinkedin ? (
                  <a
                    href={siteContent.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile (opens in new tab)"
                    className="inline-flex h-12 items-center gap-2 border border-[var(--border)] px-4 text-sm font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--text)] hover:text-[var(--text)]"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                ) : null}
              </div>
            </motion.div>
          </div>

          {/* Right asymmetric 3D neural motif column */}
          <motion.div {...motionProps(0.24)} className="lg:col-span-5 lg:mt-10">
            <EditorialMotif pointer={pointer} />
          </motion.div>
        </div>

        {/* Quiet index footer strip */}
        <motion.div
          {...motionProps(0.38)}
          className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] py-5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-subtle)]"
        >
          <span>B.Tech AI &amp; Data Science · MBM University, Jodhpur</span>
          <a
            href="#about"
            className="transition-colors hover:text-[var(--accent-ink)]"
          >
            Index ↓
          </a>
        </motion.div>
      </div>
    </section>
  );
}
