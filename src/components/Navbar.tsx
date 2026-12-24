"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { siteContent } from "@/data/content";
import { EASE_EDITORIAL } from "@/lib/motion";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const restoreFocusRef = useRef(true);

  useEffect(() => {
    const sections = siteContent.nav
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      if (scrollY < 48) {
        setActiveId((prev) => (prev === sections[0].id ? prev : sections[0].id));
        return;
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0 && scrollY >= maxScroll - 16) {
        const lastId = sections[sections.length - 1].id;
        setActiveId((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      const triggerLine = Math.min(280, Math.max(130, window.innerHeight * 0.34));
      let currentId = sections[0].id;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          currentId = section.id;
        } else {
          break;
        }
      }

      setActiveId((prev) => (prev === currentId ? prev : currentId));
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const triggerButton = toggleButtonRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !drawerRef.current) return;

      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (restoreFocusRef.current) {
        triggerButton?.focus();
      }
      restoreFocusRef.current = true;
    };
  }, [menuOpen]);

  const handleNavClick = (id: string, fromDrawer = false) => {
    setActiveId(id);
    if (fromDrawer) {
      restoreFocusRef.current = false;
    }
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "border-b border-[var(--border)] bg-[rgba(246,242,235,0.94)] backdrop-blur-sm"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-[74px] w-full max-w-[1260px] items-center justify-between px-5 sm:px-8 lg:px-12"
        >
          <a
            href="#home"
            onClick={() => handleNavClick("home")}
            className="group inline-flex items-center gap-3 text-[var(--text)]"
            aria-label={`${siteContent.profile.name} — Back to top`}
          >
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
              <span className="relative h-10 w-10 overflow-hidden rounded-full border border-[var(--text)] bg-[var(--bg-elevated)] transition-colors group-hover:border-[var(--accent)]">
                <Image
                  src="/profile.jpg"
                  alt={siteContent.profile.name}
                  width={40}
                  height={40}
                  priority
                  className="h-full w-full scale-[1.06] object-cover object-top"
                />
              </span>
              <span
                className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-[var(--bg)] bg-[var(--accent)]"
                aria-hidden="true"
              />
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] transition-colors group-hover:text-[var(--text)] sm:inline">
              {siteContent.profile.name}
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {siteContent.nav.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative px-3.5 py-2 text-[0.875rem] font-medium transition-colors ${
                      isActive
                        ? "text-[var(--text)]"
                        : "text-[var(--text-subtle)] hover:text-[var(--text)]"
                    }`}
                  >
                    {item.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-rule"
                        transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                        className="absolute inset-x-3.5 bottom-0.5 h-[1.5px] bg-[var(--accent)]"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            {siteContent.features.showAvailabilityBadge ? (
              <div className="hidden items-center gap-2 border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 sm:inline-flex">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  {siteContent.profile.availabilityLabel}
                </span>
              </div>
            ) : null}

            <button
              ref={toggleButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text)] transition-colors hover:bg-[var(--bg-elevated)] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.button
              type="button"
              aria-label="Close navigation menu backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 h-full w-full bg-[rgba(22,21,19,0.45)] backdrop-blur-[2px]"
            />
            <motion.div
              ref={drawerRef}
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
              className="absolute inset-y-0 right-0 flex w-full max-w-[320px] flex-col justify-between border-l border-[var(--border-strong)] bg-[var(--bg)] p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-5">
                  <span className="inline-flex items-center gap-2.5">
                    <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[var(--text)] bg-[var(--bg-elevated)]">
                      <Image
                        src="/profile.jpg"
                        alt={siteContent.profile.name}
                        width={36}
                        height={36}
                        className="h-full w-full scale-[1.06] object-cover object-top"
                      />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--text)]">
                      {siteContent.profile.name}
                    </span>
                  </span>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border)] text-[var(--text-muted)] transition-colors hover:border-[var(--text)] hover:text-[var(--text)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <ul className="mt-4 divide-y divide-[var(--border)]">
                  {siteContent.nav.map((item, idx) => {
                    const isActive = activeId === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          onClick={() => handleNavClick(item.id, true)}
                          aria-current={isActive ? "page" : undefined}
                          className={`flex items-center justify-between py-4 text-lg font-medium transition-colors ${
                            isActive
                              ? "text-[var(--accent-ink)]"
                              : "text-[var(--text)] hover:text-[var(--accent-ink)]"
                          }`}
                        >
                          <span>{item.label}</span>
                          <span className="font-mono text-xs text-[var(--text-subtle)]">
                            0{idx + 1}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="space-y-4 border-t border-[var(--border)] pt-5">
                <div className="flex flex-col gap-2.5">
                  <a
                    href={siteContent.profile.resumePath}
                    download={siteContent.profile.resumeDownloadName}
                    className="inline-flex h-11 items-center justify-center gap-2 bg-[var(--text)] px-4 text-sm font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-[#faf7f2]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Resume
                  </a>
                  <a
                    href={siteContent.profile.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-subtle)] underline-offset-4 transition-colors hover:text-[var(--accent-ink)] hover:underline"
                  >
                    View online
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>

                {siteContent.features.showAvailabilityBadge ? (
                  <div className="inline-flex items-center gap-2">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)]" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                      {siteContent.profile.availabilityLabel}
                    </span>
                  </div>
                ) : null}
                <p className="mt-2 font-mono text-xs text-[var(--text-subtle)]">
                  {siteContent.profile.location}
                </p>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
