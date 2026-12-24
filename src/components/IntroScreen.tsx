"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SESSION_KEY = "cg_intro_seen";
const PHASE1_MS = 2200; // dots sharpen into "Charul Giri"
const PHASE2_MS = 1300; // "AI / ML Engineer" fades in and holds under the name
const PHASE3_MS = 500; // overlay fades out (total = 4.0s)
const REDUCED_SHOW_MS = 500;
const REDUCED_FADE_MS = 300;

type IntroPhase = "hidden" | "canvas" | "reduced" | "fading";

interface Particle {
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  size: number;
  accent: boolean;
  delay: number;
  seed: number;
}

function readSeenFlag(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function writeSeenFlag(): void {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Ignore storage errors (private mode / blocked storage)
  }
}

/**
 * Short (4s) diffusion-style intro overlay.
 * Samples "Charul Giri" pixels onto an offscreen canvas and sharpens scattered
 * ink & accent dots into the name, fades in "AI / ML Engineer", then fades out.
 * Shows once per browser session, supports Skip / Escape, locks body scroll
 * while active, and honors prefers-reduced-motion.
 */
export function IntroScreen() {
  const [phase, setPhase] = useState<IntroPhase>("hidden");
  const [showSubtitle, setShowSubtitle] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const dismissedRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number>(0);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
    if (rafRef.current !== 0) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const dismiss = useCallback(
    (immediate = false) => {
      if (dismissedRef.current && !immediate) return;
      dismissedRef.current = true;
      clearTimers();
      writeSeenFlag();

      if (immediate) {
        setPhase("hidden");
        return;
      }

      setPhase("fading");
      const hideId = window.setTimeout(() => {
        setPhase("hidden");
      }, PHASE3_MS);
      timersRef.current.push(hideId);
    },
    [clearTimers]
  );

  // Decide once on mount whether to show the intro this session
  useEffect(() => {
    if (readSeenFlag()) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const startTimer = window.setTimeout(() => {
      if (prefersReduced) {
        setPhase("reduced");
        setShowSubtitle(true);
        const fadeId = window.setTimeout(() => {
          dismissedRef.current = true;
          writeSeenFlag();
          setPhase("fading");
          const endId = window.setTimeout(() => {
            setPhase("hidden");
          }, REDUCED_FADE_MS);
          timersRef.current.push(endId);
        }, REDUCED_SHOW_MS);
        timersRef.current.push(fadeId);
      } else {
        setPhase("canvas");
      }
    }, 0);

    timersRef.current.push(startTimer);
    return clearTimers;
  }, [clearTimers]);

  // Lock page scrolling & bind Escape while overlay is visible
  useEffect(() => {
    if (phase === "hidden") return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismiss(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [phase, dismiss]);

  // Canvas pixel-sampling diffusion animation (Phase 1 -> Phase 2 -> Phase 3)
  useEffect(() => {
    if (phase !== "canvas") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;

    const runAnimation = async () => {
      // Wait briefly for the loaded Manrope webfont (never blocks indefinitely)
      if (document.fonts?.ready) {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => window.setTimeout(resolve, 250)),
        ]);
      }
      if (cancelled || dismissedRef.current) return;

      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Compute responsive font size so "Charul Giri" fits comfortably on mobile & desktop
      const label = "Charul Giri";
      const headingFamily =
        getComputedStyle(document.body).fontFamily || "Manrope, sans-serif";
      const maxTextWidth = width * 0.86;
      let fontSize = Math.min(132, Math.max(46, Math.round(width * 0.145)));

      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offCtx) {
        dismiss(false);
        return;
      }

      offCtx.font = `600 ${fontSize}px ${headingFamily}`;
      const measured = offCtx.measureText(label).width;
      if (measured > maxTextWidth && measured > 0) {
        fontSize = Math.max(36, Math.floor((fontSize * maxTextWidth) / measured));
      }

      const centerY = height * 0.46;
      if (subtitleRef.current) {
        subtitleRef.current.style.top = `${Math.round(centerY + fontSize * 0.72)}px`;
      }
      offCtx.clearRect(0, 0, width, height);
      offCtx.fillStyle = "#161513";
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";
      offCtx.font = `600 ${fontSize}px ${headingFamily}`;
      offCtx.fillText(label, width / 2, centerY);

      const imageData = offCtx.getImageData(0, 0, width, height).data;
      const step = width < 640 ? 3 : width < 1200 ? 3 : 4;
      const dotBase = width < 640 ? 1.55 : width < 1200 ? 1.75 : 2.1;

      const particles: Particle[] = [];
      const spreadX = Math.min(width * 0.65, 520);
      const spreadY = Math.min(height * 0.48, 320);

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = imageData[(y * width + x) * 4 + 3];
          if (alpha > 110) {
            const seed = Math.random();
            const angle = Math.random() * Math.PI * 2;
            const dist = 0.25 + Math.random() * 0.95;
            particles.push({
              sx: x + Math.cos(angle) * spreadX * dist * 0.55,
              sy: y + Math.sin(angle) * spreadY * dist * 0.55,
              tx: x,
              ty: y,
              size: dotBase * (0.8 + (alpha / 255) * 0.35),
              accent: seed > 0.935,
              delay: Math.random() * 0.22,
              seed,
            });
          }
        }
      }

      const startTime = performance.now();

      const draw = (now: number) => {
        if (cancelled || dismissedRef.current) return;

        const elapsed = now - startTime;
        const rawT = Math.min(1, Math.max(0, elapsed / PHASE1_MS));

        ctx.fillStyle = "#F6F2EB";
        ctx.fillRect(0, 0, width, height);

        // Subtle fading background diffusion noise dots during early sharpening
        if (rawT < 0.72) {
          const noiseAlpha = (1 - rawT / 0.72) * 0.14;
          const noiseCount = width < 640 ? 65 : 110;
          ctx.fillStyle = `rgba(22, 21, 19, ${noiseAlpha.toFixed(3)})`;
          for (let i = 0; i < noiseCount; i += 1) {
            const nx = ((i * 73.13 + Math.floor(elapsed / 65) * 37.7) % width + width) % width;
            const ny = ((i * 191.7 + Math.floor(elapsed / 65) * 91.3) % height + height) % height;
            ctx.fillRect(nx, ny, 1.5, 1.5);
          }
        }

        // Draw sharpening text particles
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          const local = Math.max(0, Math.min(1, (rawT - p.delay) / (1 - p.delay)));
          // Smooth ease-out cubic
          const eased = 1 - Math.pow(1 - local, 3);
          const jitter = (1 - eased) * 5;
          const x = p.sx + (p.tx - p.sx) * eased + Math.sin(now * 0.015 + p.seed * 40) * jitter;
          const y = p.sy + (p.ty - p.sy) * eased + Math.cos(now * 0.015 + p.seed * 27) * jitter;
          const radius = p.size * (0.65 + eased * 0.35);

          if (p.accent && eased < 0.96) {
            ctx.fillStyle = `rgba(194, 65, 36, ${(0.25 + eased * 0.7).toFixed(3)})`;
          } else if (p.accent) {
            ctx.fillStyle = "#C24124";
          } else {
            ctx.fillStyle = `rgba(22, 21, 19, ${(0.2 + eased * 0.8).toFixed(3)})`;
          }

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        if (rawT < 1) {
          rafRef.current = window.requestAnimationFrame(draw);
        } else {
          // Draw crisp final text layer right over converged dots for sharp print quality
          ctx.fillStyle = "#F6F2EB";
          ctx.fillRect(0, 0, width, height);
          ctx.fillStyle = "#161513";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.font = `600 ${fontSize}px ${headingFamily}`;
          ctx.fillText(label, width / 2, centerY);

          // Tiny vermilion period dot accent
          const halfW = ctx.measureText(label).width / 2;
          ctx.fillStyle = "#C24124";
          ctx.beginPath();
          ctx.arc(
            width / 2 + halfW + Math.max(8, fontSize * 0.09),
            centerY + fontSize * 0.24,
            Math.max(4, fontSize * 0.055),
            0,
            Math.PI * 2
          );
          ctx.fill();

          // Phase 2: fade in subtitle
          setShowSubtitle(true);

          const fadeTimer = window.setTimeout(() => {
            dismiss(false);
          }, PHASE2_MS);
          timersRef.current.push(fadeTimer);
        }
      };

      rafRef.current = window.requestAnimationFrame(draw);
    };

    void runAnimation();

    return () => {
      cancelled = true;
      if (rafRef.current !== 0) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [phase, dismiss]);

  if (phase === "hidden") return null;

  const isFading = phase === "fading";
  const isReduced = phase === "reduced";

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg)] transition-opacity ease-out ${
        isFading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{
        transitionDuration: isReduced ? `${REDUCED_FADE_MS}ms` : `${PHASE3_MS}ms`,
      }}
    >
      {/* Decorative animation layer marked aria-hidden */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
      >
        {isReduced ? (
          <div className="px-6 text-center">
            <p className="text-[clamp(2.5rem,11vw,7.5rem)] font-semibold leading-none tracking-[-0.04em] text-[var(--text)]">
              Charul Giri
              <span className="text-[var(--accent)]">.</span>
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-ink)] sm:text-sm">
              AI / ML Engineer
            </p>
          </div>
        ) : (
          <>
            <canvas
              ref={canvasRef}
              className="absolute inset-0 h-full w-full"
            />
            <p
              ref={subtitleRef}
              className={`absolute inset-x-0 text-center font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-ink)] transition-all duration-500 sm:text-sm ${
                showSubtitle
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              }`}
              style={{ top: "56%" }}
            >
              AI / ML Engineer
            </p>
          </>
        )}
      </div>

      {/* Accessible Skip button (also triggered by Escape key) */}
      <button
        type="button"
        onClick={() => dismiss(false)}
        className="fixed bottom-6 right-6 z-[101] border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-subtle)] transition-colors hover:border-[var(--text)] hover:text-[var(--text)]"
      >
        Skip
      </button>
    </div>
  );
}
