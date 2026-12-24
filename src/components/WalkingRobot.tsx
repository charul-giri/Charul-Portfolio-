"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const WALK_DURATION_MS = 20000;
const WAVE_DURATION_MS = 1350;
const VIEW_W = 180;
const VIEW_H = 200;

function getAdultHeight(viewportWidth: number): number {
  if (viewportWidth >= 1024) return 120;
  if (viewportWidth >= 640) return 96;
  return 74;
}

/** Smooth 0 -> 1 crossfade helper centered at `edge` with half-width `half`. */
function smoothStep01(value: number, edge: number, half: number): number {
  const t = Math.max(0, Math.min(1, (value - (edge - half)) / (half * 2)));
  return t * t * (3 - 2 * t);
}

/** Quick scale-up and gentle settle "grow pop" impulse around a milestone. */
function growPop(progress: number, milestone: number): number {
  const dt = progress - milestone;
  if (dt < 0 || dt > 0.045) return 0;
  const u = dt / 0.045;
  return Math.sin(u * Math.PI) * Math.exp(-u * 1.4) * 0.16;
}

/**
 * Three-stage evolving inline SVG walking robot for the Skills section.
 * Completely independent character family from ContactRobot:
 *   0–33%   Baby  (round big head, huge eyes, tiny sprout antenna, wobbly steps)
 *   33–66%  Teen  (squarer head, backpack, angled antenna, steady stride)
 *   66–100% Adult (broad shoulders, face screen, glowing chest core, slow steps)
 * Animates strictly via CSS transforms and opacity inside requestAnimationFrame.
 */
export function WalkingRobot() {
  const prefersReduced = Boolean(useReducedMotion());

  const trackRef = useRef<HTMLDivElement | null>(null);
  const walkerRef = useRef<HTMLDivElement | null>(null);

  // Stage wrappers for smooth crossfade
  const babyGroupRef = useRef<SVGGElement | null>(null);
  const teenGroupRef = useRef<SVGGElement | null>(null);
  const adultGroupRef = useRef<SVGGElement | null>(null);

  // Baby moving parts
  const babyBodyRef = useRef<SVGGElement | null>(null);
  const babyLLegRef = useRef<SVGGElement | null>(null);
  const babyRLegRef = useRef<SVGGElement | null>(null);
  const babyLArmRef = useRef<SVGGElement | null>(null);
  const babyRArmRef = useRef<SVGGElement | null>(null);

  // Teen moving parts
  const teenBodyRef = useRef<SVGGElement | null>(null);
  const teenLLegRef = useRef<SVGGElement | null>(null);
  const teenRLegRef = useRef<SVGGElement | null>(null);
  const teenLArmRef = useRef<SVGGElement | null>(null);
  const teenRArmRef = useRef<SVGGElement | null>(null);

  // Adult moving parts
  const adultBodyRef = useRef<SVGGElement | null>(null);
  const adultLLegRef = useRef<SVGGElement | null>(null);
  const adultRLegRef = useRef<SVGGElement | null>(null);
  const adultLArmRef = useRef<SVGGElement | null>(null);
  const adultRArmRef = useRef<SVGGElement | null>(null);
  const adultGlowRef = useRef<SVGCircleElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const walker = walkerRef.current;
    if (!track || !walker) return;

    const getMetrics = () => {
      const trackWidth = track.getBoundingClientRect().width;
      const adultHeight = getAdultHeight(window.innerWidth);
      const adultScale = adultHeight / VIEW_H;
      const adultWidth = VIEW_W * adultScale;
      return { trackWidth, adultHeight, adultScale, adultWidth };
    };

    const setStageOpacities = (baby: number, teen: number, adult: number) => {
      if (babyGroupRef.current) babyGroupRef.current.style.opacity = baby.toFixed(3);
      if (teenGroupRef.current) teenGroupRef.current.style.opacity = teen.toFixed(3);
      if (adultGroupRef.current) adultGroupRef.current.style.opacity = adult.toFixed(3);
    };

    const setLimbPose = (
      refs: {
        body: SVGGElement | null;
        lLeg: SVGGElement | null;
        rLeg: SVGGElement | null;
        lArm: SVGGElement | null;
        rArm: SVGGElement | null;
      },
      pivots: { lLeg: string; rLeg: string; lArm: string; rArm: string },
      bob: number,
      tilt: number,
      legDeg: number,
      lArmDeg: number,
      rArmDeg: number
    ) => {
      if (refs.body) {
        refs.body.setAttribute(
          "transform",
          `translate(0, ${bob.toFixed(2)}) rotate(${tilt.toFixed(2)} 90 120)`
        );
      }
      if (refs.lLeg) {
        refs.lLeg.setAttribute("transform", `rotate(${legDeg.toFixed(2)} ${pivots.lLeg})`);
      }
      if (refs.rLeg) {
        refs.rLeg.setAttribute("transform", `rotate(${(-legDeg).toFixed(2)} ${pivots.rLeg})`);
      }
      if (refs.lArm) {
        refs.lArm.setAttribute("transform", `rotate(${lArmDeg.toFixed(2)} ${pivots.lArm})`);
      }
      if (refs.rArm) {
        refs.rArm.setAttribute("transform", `rotate(${rArmDeg.toFixed(2)} ${pivots.rArm})`);
      }
    };

    const placeAdultAtEnd = () => {
      const { trackWidth, adultScale, adultWidth } = getMetrics();
      const endX = Math.max(0, trackWidth - adultWidth);
      walker.style.transform = `translate3d(${endX.toFixed(1)}px, 0, 0) scale(${adultScale.toFixed(4)})`;
      setStageOpacities(0, 0, 1);
      setLimbPose(
        {
          body: adultBodyRef.current,
          lLeg: adultLLegRef.current,
          rLeg: adultRLegRef.current,
          lArm: adultLArmRef.current,
          rArm: adultRArmRef.current,
        },
        { lLeg: "73 144", rLeg: "107 144", lArm: "44 96", rArm: "136 96" },
        0,
        0,
        0,
        0,
        0
      );
      if (adultGlowRef.current) adultGlowRef.current.setAttribute("opacity", "0.35");
    };

    const placeBabyAtStart = () => {
      const { adultHeight } = getMetrics();
      const startScale = (adultHeight >= 100 ? 28 : 26) / VIEW_H;
      walker.style.transform = `translate3d(0px, 0, 0) scale(${startScale.toFixed(4)})`;
      setStageOpacities(1, 0, 0);
      setLimbPose(
        {
          body: babyBodyRef.current,
          lLeg: babyLLegRef.current,
          rLeg: babyRLegRef.current,
          lArm: babyLArmRef.current,
          rArm: babyRArmRef.current,
        },
        { lLeg: "78 166", rLeg: "102 166", lArm: "56 138", rArm: "124 138" },
        0,
        0,
        0,
        0,
        0
      );
    };

    // Reduced motion: adult standing still at the right edge
    if (prefersReduced) {
      placeAdultAtEnd();
      const onResize = () => placeAdultAtEnd();
      window.addEventListener("resize", onResize, { passive: true });
      return () => window.removeEventListener("resize", onResize);
    }

    let rafId = 0;
    let mode: "idle" | "walking" | "waving" | "done" = "idle";
    let walkStart = 0;
    let waveStart = 0;
    let wasInView = false;

    // Accumulated gait phases so each stage keeps its own step tempo smoothly
    let babyPhase = 0;
    let teenPhase = 0;
    let adultPhase = 0;
    let lastNow = 0;

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;

      const { trackWidth, adultHeight, adultScale, adultWidth } = getMetrics();
      const endX = Math.max(0, trackWidth - adultWidth);

      // Desired visual heights mapped cleanly into the shared 200px SVG viewBox
      const startHeight = adultHeight >= 100 ? 28 : 26;
      const startScale = startHeight / VIEW_H;

      if (mode === "walking") {
        const progress = Math.min(1, Math.max(0, (now - walkStart) / WALK_DURATION_MS));
        const x = endX * progress;

        // Grow steadily across the walk + quick pop at 33% and 66%
        const linearScale = startScale + (adultScale - startScale) * progress;
        const popFactor = 1 + growPop(progress, 0.33) + growPop(progress, 0.66);
        const totalScale = linearScale * popFactor;

        // Smooth crossfades between Baby (0–33%), Teen (33–66%), Adult (66–100%)
        const toTeen = smoothStep01(progress, 0.33, 0.032);
        const toAdult = smoothStep01(progress, 0.66, 0.032);
        const babyOp = 1 - toTeen;
        const teenOp = toTeen * (1 - toAdult);
        const adultOp = toAdult;
        setStageOpacities(babyOp, teenOp, adultOp);

        // Stage-specific tempos (Baby: quick tiny wobbly steps; Teen: medium; Adult: slow long steps)
        babyPhase += dt * ((Math.PI * 2) / 0.68);
        teenPhase += dt * ((Math.PI * 2) / 1.05);
        adultPhase += dt * ((Math.PI * 2) / 1.38);

        walker.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0) scale(${totalScale.toFixed(4)})`;

        if (babyOp > 0.001) {
          setLimbPose(
            {
              body: babyBodyRef.current,
              lLeg: babyLLegRef.current,
              rLeg: babyRLegRef.current,
              lArm: babyLArmRef.current,
              rArm: babyRArmRef.current,
            },
            { lLeg: "78 166", rLeg: "102 166", lArm: "56 138", rArm: "124 138" },
            -Math.abs(Math.sin(babyPhase)) * 7,
            Math.sin(babyPhase) * 3.8,
            Math.sin(babyPhase) * 20,
            -Math.sin(babyPhase) * 18,
            Math.sin(babyPhase) * 18
          );
        }

        if (teenOp > 0.001) {
          setLimbPose(
            {
              body: teenBodyRef.current,
              lLeg: teenLLegRef.current,
              rLeg: teenRLegRef.current,
              lArm: teenLArmRef.current,
              rArm: teenRArmRef.current,
            },
            { lLeg: "74 152", rLeg: "106 152", lArm: "48 112", rArm: "132 112" },
            -Math.abs(Math.sin(teenPhase)) * 5,
            Math.sin(teenPhase) * 1.4,
            Math.sin(teenPhase) * 16,
            -Math.sin(teenPhase) * 15,
            Math.sin(teenPhase) * 15
          );
        }

        if (adultOp > 0.001) {
          setLimbPose(
            {
              body: adultBodyRef.current,
              lLeg: adultLLegRef.current,
              rLeg: adultRLegRef.current,
              lArm: adultLArmRef.current,
              rArm: adultRArmRef.current,
            },
            { lLeg: "73 144", rLeg: "107 144", lArm: "44 96", rArm: "136 96" },
            -Math.abs(Math.sin(adultPhase)) * 3.8,
            Math.sin(adultPhase) * 0.7,
            Math.sin(adultPhase) * 12,
            -Math.sin(adultPhase) * 12,
            Math.sin(adultPhase) * 12
          );
          if (adultGlowRef.current) {
            adultGlowRef.current.setAttribute(
              "opacity",
              (0.28 + Math.sin(now * 0.005) * 0.14).toFixed(3)
            );
          }
        }

        if (progress >= 1) {
          mode = "waving";
          waveStart = now;
        }
      } else if (mode === "waving") {
        const w = Math.min(1, Math.max(0, (now - waveStart) / WAVE_DURATION_MS));
        const envelope = Math.sin(w * Math.PI);
        const waveAngle = -118 * envelope + Math.sin(w * Math.PI * 4) * 16 * envelope;

        walker.style.transform = `translate3d(${endX.toFixed(2)}px, 0, 0) scale(${adultScale.toFixed(4)})`;
        setStageOpacities(0, 0, 1);
        setLimbPose(
          {
            body: adultBodyRef.current,
            lLeg: adultLLegRef.current,
            rLeg: adultRLegRef.current,
            lArm: adultLArmRef.current,
            rArm: adultRArmRef.current,
          },
          { lLeg: "73 144", rLeg: "107 144", lArm: "44 96", rArm: "136 96" },
          0,
          0,
          0,
          0,
          waveAngle
        );
        if (adultGlowRef.current) {
          adultGlowRef.current.setAttribute(
            "opacity",
            (0.32 + envelope * 0.42).toFixed(3)
          );
        }

        if (w >= 1) {
          mode = "done";
          placeAdultAtEnd();
          stopLoop();
          return;
        }
      } else {
        stopLoop();
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startWalk = () => {
      stopLoop();
      mode = "walking";
      const now = performance.now();
      walkStart = now;
      lastNow = now;
      babyPhase = 0;
      teenPhase = 0;
      adultPhase = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const section = track.closest("section") ?? track;
    placeBabyAtStart();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!wasInView) {
            wasInView = true;
            startWalk();
          }
        } else {
          wasInView = false;
          stopLoop();
          mode = "idle";
          placeBabyAtStart();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(section);

    const onResize = () => {
      if (mode === "done") placeAdultAtEnd();
      else if (mode === "idle") placeBabyAtStart();
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [prefersReduced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-20 overflow-hidden sm:h-28 lg:h-36"
    >
      <div className="mx-auto h-full w-full max-w-[1260px] px-5 sm:px-8 lg:px-12">
        <div ref={trackRef} className="relative h-full w-full">
          {/* Thin ink baseline inside the existing empty space above Skills headline */}
          <div
            className="absolute inset-x-0 bottom-1.5 h-px bg-[var(--border-strong)] sm:bottom-2 lg:bottom-3"
            aria-hidden="true"
          />

          {/* Shared viewBox container anchored on the baseline (transform + opacity only) */}
          <div
            ref={walkerRef}
            className="absolute bottom-1.5 left-0 h-[200px] w-[180px] origin-bottom-left will-change-transform sm:bottom-2 lg:bottom-3"
            style={{ transform: "translate3d(0px, 0, 0) scale(0.14)" }}
          >
            <svg
              viewBox="0 0 180 200"
              fill="none"
              aria-hidden="true"
              focusable="false"
              className="h-full w-full overflow-visible"
            >
              {/* Soft ground shadow shared across stages */}
              <ellipse
                cx="90"
                cy="195"
                rx="40"
                ry="4.5"
                fill="#161513"
                opacity="0.1"
              />

              {/* ── STAGE 1: BABY (round oversized head, tiny plump body, stubby legs, huge eyes, tiny sprout antenna) ── */}
              <g ref={babyGroupRef} style={{ opacity: 1 }}>
                <g ref={babyBodyRef}>
                  {/* Stubby legs */}
                  <g ref={babyLLegRef}>
                    <rect
                      x="71"
                      y="164"
                      width="14"
                      height="24"
                      rx="7"
                      fill="#EFEAE0"
                      stroke="#161513"
                      strokeWidth="3.2"
                    />
                    <ellipse
                      cx="79"
                      cy="189"
                      rx="10"
                      ry="5.5"
                      fill="#EFEAE0"
                      stroke="#161513"
                      strokeWidth="3"
                    />
                  </g>
                  <g ref={babyRLegRef}>
                    <rect
                      x="95"
                      y="164"
                      width="14"
                      height="24"
                      rx="7"
                      fill="#EFEAE0"
                      stroke="#161513"
                      strokeWidth="3.2"
                    />
                    <ellipse
                      cx="103"
                      cy="189"
                      rx="10"
                      ry="5.5"
                      fill="#EFEAE0"
                      stroke="#161513"
                      strokeWidth="3"
                    />
                  </g>

                  {/* Tiny rounded arms */}
                  <g ref={babyLArmRef}>
                    <path
                      d="M 56 138 C 43 142, 40 154, 46 161"
                      stroke="#161513"
                      strokeWidth="3.4"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="46"
                      cy="162"
                      r="6"
                      fill="#E7E0D3"
                      stroke="#161513"
                      strokeWidth="2.8"
                    />
                  </g>
                  <g ref={babyRArmRef}>
                    <path
                      d="M 124 138 C 137 142, 140 154, 134 161"
                      stroke="#161513"
                      strokeWidth="3.4"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="134"
                      cy="162"
                      r="6"
                      fill="#E7E0D3"
                      stroke="#161513"
                      strokeWidth="2.8"
                    />
                  </g>

                  {/* Tiny plump body */}
                  <ellipse
                    cx="90"
                    cy="148"
                    rx="34"
                    ry="25"
                    fill="#EFEAE0"
                    stroke="#161513"
                    strokeWidth="3.4"
                  />
                  <circle cx="90" cy="149" r="5" fill="#C24124" />

                  {/* Very small curled sprout antenna */}
                  <path
                    d="M 90 36 C 88 22, 98 16, 104 22"
                    stroke="#161513"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <circle
                    cx="106"
                    cy="24"
                    r="5.5"
                    fill="#C24124"
                    stroke="#161513"
                    strokeWidth="2.5"
                  />

                  {/* Big round baby head */}
                  <ellipse
                    cx="90"
                    cy="84"
                    rx="58"
                    ry="50"
                    fill="#EFEAE0"
                    stroke="#161513"
                    strokeWidth="3.6"
                  />

                  {/* Two huge curious eyes */}
                  <circle
                    cx="68"
                    cy="82"
                    r="18"
                    fill="#F6F2EB"
                    stroke="#161513"
                    strokeWidth="2.8"
                  />
                  <circle cx="72" cy="83" r="9" fill="#C24124" />
                  <circle cx="69" cy="78" r="3.5" fill="#F6F2EB" />

                  <circle
                    cx="112"
                    cy="82"
                    r="18"
                    fill="#F6F2EB"
                    stroke="#161513"
                    strokeWidth="2.8"
                  />
                  <circle cx="116" cy="83" r="9" fill="#C24124" />
                  <circle cx="113" cy="78" r="3.5" fill="#F6F2EB" />

                  {/* Cute tiny blush dots + smile */}
                  <circle cx="51" cy="98" r="4" fill="#C24124" opacity="0.24" />
                  <circle cx="129" cy="98" r="4" fill="#C24124" opacity="0.24" />
                  <path
                    d="M 83 102 Q 90 109, 97 102"
                    stroke="#161513"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    fill="none"
                  />
                </g>
              </g>

              {/* ── STAGE 2: TEEN (squarer head, backpack, visible angled antenna, longer nimble limbs) ── */}
              <g ref={teenGroupRef} style={{ opacity: 0 }}>
                <g ref={teenBodyRef}>
                  {/* Little boxy backpack peeking on the left */}
                  <rect
                    x="38"
                    y="104"
                    width="18"
                    height="36"
                    rx="5"
                    fill="#E7E0D3"
                    stroke="#161513"
                    strokeWidth="2.5"
                  />
                  <line
                    x1="43"
                    y1="115"
                    x2="51"
                    y2="115"
                    stroke="#161513"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />

                  {/* Longer legs */}
                  <g ref={teenLLegRef}>
                    <rect
                      x="67"
                      y="148"
                      width="13"
                      height="36"
                      rx="5"
                      fill="#E7E0D3"
                      stroke="#161513"
                      strokeWidth="2.5"
                    />
                    <rect
                      x="62"
                      y="181"
                      width="24"
                      height="11"
                      rx="5"
                      fill="#EFEAE0"
                      stroke="#161513"
                      strokeWidth="2.5"
                    />
                  </g>
                  <g ref={teenRLegRef}>
                    <rect
                      x="100"
                      y="148"
                      width="13"
                      height="36"
                      rx="5"
                      fill="#E7E0D3"
                      stroke="#161513"
                      strokeWidth="2.5"
                    />
                    <rect
                      x="96"
                      y="181"
                      width="24"
                      height="11"
                      rx="5"
                      fill="#EFEAE0"
                      stroke="#161513"
                      strokeWidth="2.5"
                    />
                  </g>

                  {/* Longer swinging arms */}
                  <g ref={teenLArmRef}>
                    <path
                      d="M 48 112 C 36 122, 34 140, 38 152"
                      stroke="#161513"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <rect
                      x="32"
                      y="150"
                      width="12"
                      height="10"
                      rx="4"
                      fill="#EFEAE0"
                      stroke="#161513"
                      strokeWidth="2.3"
                    />
                  </g>
                  <g ref={teenRArmRef}>
                    <path
                      d="M 132 112 C 144 122, 146 140, 142 152"
                      stroke="#161513"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <rect
                      x="136"
                      y="150"
                      width="12"
                      height="10"
                      rx="4"
                      fill="#EFEAE0"
                      stroke="#161513"
                      strokeWidth="2.3"
                    />
                  </g>

                  {/* Confident torso + compact chest panel */}
                  <rect
                    x="52"
                    y="100"
                    width="76"
                    height="54"
                    rx="10"
                    fill="#EFEAE0"
                    stroke="#161513"
                    strokeWidth="2.8"
                  />
                  <rect
                    x="68"
                    y="113"
                    width="44"
                    height="24"
                    rx="4"
                    fill="#F6F2EB"
                    stroke="#161513"
                    strokeWidth="1.9"
                  />
                  <circle cx="80" cy="125" r="3" fill="#C24124" />
                  <line
                    x1="89"
                    y1="125"
                    x2="104"
                    y2="125"
                    stroke="#161513"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  {/* Neck */}
                  <rect
                    x="81"
                    y="88"
                    width="18"
                    height="14"
                    rx="3"
                    fill="#E7E0D3"
                    stroke="#161513"
                    strokeWidth="2.3"
                  />

                  {/* Visible angled antenna */}
                  <line
                    x1="104"
                    y1="32"
                    x2="116"
                    y2="12"
                    stroke="#161513"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="118"
                    cy="11"
                    r="5"
                    fill="#C24124"
                    stroke="#161513"
                    strokeWidth="2"
                  />

                  {/* Squarer chamfered head */}
                  <path
                    d="M 52 32 H 128 L 138 42 V 82 L 128 92 H 52 L 42 82 V 42 Z"
                    fill="#EFEAE0"
                    stroke="#161513"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />

                  {/* Energetic angled visor eyes */}
                  <rect
                    x="55"
                    y="48"
                    width="70"
                    height="26"
                    rx="6"
                    fill="#F6F2EB"
                    stroke="#161513"
                    strokeWidth="2"
                  />
                  <rect x="69" y="55" width="12" height="12" rx="3" fill="#C24124" />
                  <rect x="99" y="55" width="12" height="12" rx="3" fill="#C24124" />

                  {/* Determined teen grin */}
                  <path
                    d="M 80 82 Q 92 86, 102 80"
                    stroke="#161513"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                </g>
              </g>

              {/* ── STAGE 3: ADULT (tall, balanced, broad shoulders, sleek face screen, glowing chest core, detailed outline) ── */}
              <g ref={adultGroupRef} style={{ opacity: 0 }}>
                <g ref={adultBodyRef}>
                  {/* Sculpted tall legs with knee joints */}
                  <g ref={adultLLegRef}>
                    <rect
                      x="64"
                      y="144"
                      width="17"
                      height="39"
                      rx="5"
                      fill="#E7E0D3"
                      stroke="#161513"
                      strokeWidth="2.4"
                    />
                    <line
                      x1="66"
                      y1="164"
                      x2="79"
                      y2="164"
                      stroke="#161513"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M 56 184 H 85 V 192 H 56 Z"
                      fill="#EFEAE0"
                      stroke="#161513"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                  </g>
                  <g ref={adultRLegRef}>
                    <rect
                      x="99"
                      y="144"
                      width="17"
                      height="39"
                      rx="5"
                      fill="#E7E0D3"
                      stroke="#161513"
                      strokeWidth="2.4"
                    />
                    <line
                      x1="101"
                      y1="164"
                      x2="114"
                      y2="164"
                      stroke="#161513"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M 95 184 H 124 V 192 H 95 Z"
                      fill="#EFEAE0"
                      stroke="#161513"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                  </g>

                  {/* Left arm with shoulder cap */}
                  <g ref={adultLArmRef}>
                    <circle
                      cx="44"
                      cy="96"
                      r="8"
                      fill="#E7E0D3"
                      stroke="#161513"
                      strokeWidth="2.3"
                    />
                    <path
                      d="M 41 103 L 34 134 L 38 148"
                      stroke="#161513"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                    <rect
                      x="32"
                      y="146"
                      width="13"
                      height="11"
                      rx="3"
                      fill="#EFEAE0"
                      stroke="#161513"
                      strokeWidth="2.2"
                    />
                  </g>

                  {/* Right arm (raises to wave once at right edge) */}
                  <g ref={adultRArmRef}>
                    <circle
                      cx="136"
                      cy="96"
                      r="8"
                      fill="#E7E0D3"
                      stroke="#161513"
                      strokeWidth="2.3"
                    />
                    <path
                      d="M 139 103 L 146 134 L 142 148"
                      stroke="#161513"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                    <rect
                      x="135"
                      y="146"
                      width="13"
                      height="11"
                      rx="3"
                      fill="#EFEAE0"
                      stroke="#161513"
                      strokeWidth="2.2"
                    />
                  </g>

                  {/* Broader trapezoidal torso */}
                  <path
                    d="M 46 86 H 134 L 126 144 H 54 Z"
                    fill="#EFEAE0"
                    stroke="#161513"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  />
                  {/* Waist belt accent rule */}
                  <line
                    x1="54"
                    y1="133"
                    x2="126"
                    y2="133"
                    stroke="#161513"
                    strokeWidth="1.6"
                  />

                  {/* Chest panel with glowing vermilion core light */}
                  <rect
                    x="65"
                    y="98"
                    width="50"
                    height="27"
                    rx="4"
                    fill="#F6F2EB"
                    stroke="#161513"
                    strokeWidth="1.8"
                  />
                  <circle
                    ref={adultGlowRef}
                    cx="90"
                    cy="111.5"
                    r="11"
                    fill="#C24124"
                    opacity="0.32"
                  />
                  <circle
                    cx="90"
                    cy="111.5"
                    r="4.8"
                    fill="#C24124"
                    stroke="#161513"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="71"
                    y1="106"
                    x2="78"
                    y2="106"
                    stroke="#161513"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <line
                    x1="102"
                    y1="117"
                    x2="109"
                    y2="117"
                    stroke="#161513"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />

                  {/* Detailed collar/neck */}
                  <rect
                    x="77"
                    y="75"
                    width="26"
                    height="12"
                    rx="2"
                    fill="#E7E0D3"
                    stroke="#161513"
                    strokeWidth="2.2"
                  />

                  {/* Twin precision antenna + vermilion tip */}
                  <line
                    x1="66"
                    y1="28"
                    x2="66"
                    y2="12"
                    stroke="#161513"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="66" cy="10" r="3.6" fill="#161513" />
                  <line
                    x1="114"
                    y1="28"
                    x2="114"
                    y2="8"
                    stroke="#161513"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="114"
                    cy="6"
                    r="4.4"
                    fill="#C24124"
                    stroke="#161513"
                    strokeWidth="1.6"
                  />

                  {/* Side ear plates */}
                  <rect
                    x="44"
                    y="40"
                    width="8"
                    height="24"
                    rx="2"
                    fill="#E7E0D3"
                    stroke="#161513"
                    strokeWidth="2"
                  />
                  <rect
                    x="128"
                    y="40"
                    width="8"
                    height="24"
                    rx="2"
                    fill="#E7E0D3"
                    stroke="#161513"
                    strokeWidth="2"
                  />

                  {/* Architectural balanced head */}
                  <rect
                    x="52"
                    y="28"
                    width="76"
                    height="48"
                    rx="10"
                    fill="#EFEAE0"
                    stroke="#161513"
                    strokeWidth="2.6"
                  />
                  {/* Clear dark-ink face screen with warm glowing vermilion bars */}
                  <rect
                    x="60"
                    y="38"
                    width="60"
                    height="26"
                    rx="5"
                    fill="#161513"
                  />
                  <circle cx="77" cy="51" r="4.8" fill="#C24124" />
                  <circle cx="103" cy="51" r="4.8" fill="#C24124" />
                  <line
                    x1="86"
                    y1="57"
                    x2="94"
                    y2="57"
                    stroke="#F6F2EB"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    opacity="0.8"
                  />
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
