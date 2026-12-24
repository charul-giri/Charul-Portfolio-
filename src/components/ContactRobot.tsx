"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { useReducedMotion } from "framer-motion";

interface ContactRobotProps {
  /** Optional ref to the contact form so the robot glances toward it while hovered. */
  formRef: RefObject<HTMLFormElement | null>;
  /** True when the user hovers/focuses inside the contact form. */
  isOverForm: boolean;
  /** Incrementing trigger count fired on successful message submission. */
  happyTrigger: number;
}

/**
 * Hand-made editorial inline SVG robot companion for the Contact section.
 * Matches the site's warm archival-paper, carbon-ink, and vermilion palette.
 * Pure SVG + requestAnimationFrame DOM transforms (zero external libraries).
 */
export function ContactRobot({
  formRef,
  isOverForm,
  happyTrigger,
}: ContactRobotProps) {
  const prefersReduced = Boolean(useReducedMotion());

  const containerRef = useRef<HTMLDivElement | null>(null);
  const wholeGroupRef = useRef<SVGGElement | null>(null);
  const headGroupRef = useRef<SVGGElement | null>(null);
  const leftPupilRef = useRef<SVGGElement | null>(null);
  const rightPupilRef = useRef<SVGGElement | null>(null);
  const leftLidRef = useRef<SVGRectElement | null>(null);
  const rightLidRef = useRef<SVGRectElement | null>(null);
  const waveArmRef = useRef<SVGGElement | null>(null);
  const antennaGlowRef = useRef<SVGCircleElement | null>(null);
  const shadowRef = useRef<SVGEllipseElement | null>(null);

  const isHoveredRef = useRef(false);
  const isOverFormRef = useRef(isOverForm);
  const happyUntilRef = useRef(0);
  const happyStartRef = useRef(0);

  const [isHappy, setIsHappy] = useState(false);

  useEffect(() => {
    isOverFormRef.current = isOverForm;
  }, [isOverForm]);

  useEffect(() => {
    if (happyTrigger === 0 || prefersReduced) return;
    const now = performance.now();
    happyStartRef.current = now;
    happyUntilRef.current = now + 3600;
    const startTimer = window.setTimeout(() => setIsHappy(true), 0);
    const endTimer = window.setTimeout(() => setIsHappy(false), 3600);
    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(endTimer);
    };
  }, [happyTrigger, prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;

    const isTouchOnly = window.matchMedia(
      "(hover: none) and (pointer: coarse)"
    ).matches;

    const mouse = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5, hasMoved: false };
    const current = {
      px: 0,
      py: 0,
      headTilt: 0,
      headX: 0,
      headY: 0,
      bodyX: 0,
      bodyY: 0,
      wave: 0,
      glow: 0.25,
    };

    let rafId = 0;
    let blinkTimeoutId = 0;
    let blinkEndTimeoutId = 0;
    let isBlinking = false;
    let isDisposed = false;

    const scheduleNextBlink = () => {
      if (isDisposed) return;
      const delay = 3000 + Math.random() * 2000;
      blinkTimeoutId = window.setTimeout(() => {
        if (isDisposed) return;
        isBlinking = true;
        blinkEndTimeoutId = window.setTimeout(() => {
          isBlinking = false;
          scheduleNextBlink();
        }, 150);
      }, delay);
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.hasMoved = true;
    };

    if (!isTouchOnly) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }
    scheduleNextBlink();

    const animate = (now: number) => {
      // Compute target gaze direction relative to robot center
      let targetNx = 0;
      let targetNy = 0;

      if (!isTouchOnly && containerRef.current) {
        const robotRect = containerRef.current.getBoundingClientRect();
        const rcx = robotRect.left + robotRect.width * 0.5;
        const rcy = robotRect.top + robotRect.height * 0.42;

        let targetX = mouse.x;
        let targetY = mouse.y;
        let shouldTrack = mouse.hasMoved;

        if (isOverFormRef.current && formRef.current) {
          const fRect = formRef.current.getBoundingClientRect();
          targetX = fRect.left + fRect.width * 0.45;
          targetY = fRect.top + fRect.height * 0.35;
          shouldTrack = true;
        }

        if (shouldTrack) {
          const dx = targetX - rcx;
          const dy = targetY - rcy;
          const dist = Math.hypot(dx, dy);
          const norm = Math.min(1, dist / 260);
          if (dist > 0.5) {
            targetNx = (dx / dist) * norm;
            targetNy = (dy / dist) * norm;
          }
        }
      }

      // Smooth exponential easing
      const ease = 0.1;
      current.px += (targetNx * 4.4 - current.px) * ease;
      current.py += (targetNy * 3.6 - current.py) * ease;
      current.headTilt += (targetNx * 7.5 - current.headTilt) * 0.085;
      current.headX += (targetNx * 3.2 - current.headX) * 0.085;
      current.headY += (targetNy * 2.2 - current.headY) * 0.085;
      current.bodyX += (targetNx * 3.8 - current.bodyX) * 0.07;
      current.bodyY += (targetNy * 2.2 - current.bodyY) * 0.07;

      // Idle floating bob
      const bob = Math.sin(now * 0.0022) * 3.8;

      // Happy jump curve (~1.1s double hop after successful send)
      let jumpY = 0;
      if (now < happyUntilRef.current) {
        const elapsed = (now - happyStartRef.current) / 1000;
        if (elapsed < 1.15) {
          jumpY = -Math.abs(Math.sin(elapsed * Math.PI * 2.6)) * 12 * Math.max(0, 1 - elapsed / 1.15);
        }
      }

      // Right-arm wave on hover
      const waveTarget = isHoveredRef.current
        ? -24 + Math.sin(now * 0.011) * 18
        : 0;
      current.wave += (waveTarget - current.wave) * 0.16;

      // Antenna tip glow pulse
      const baseGlow = isHoveredRef.current || now < happyUntilRef.current ? 0.52 : 0.22;
      const glowTarget = baseGlow + Math.sin(now * 0.004) * 0.1;
      current.glow += (glowTarget - current.glow) * 0.1;

      if (wholeGroupRef.current) {
        wholeGroupRef.current.setAttribute(
          "transform",
          `translate(${current.bodyX.toFixed(2)}, ${(current.bodyY + bob + jumpY).toFixed(2)})`
        );
      }

      if (shadowRef.current) {
        const shadowScale = Math.max(0.76, 1 + (bob + jumpY) * 0.014);
        shadowRef.current.setAttribute("rx", (46 * shadowScale).toFixed(1));
        shadowRef.current.setAttribute(
          "opacity",
          Math.max(0.05, 0.095 + (bob + jumpY) * 0.0025).toFixed(3)
        );
      }

      if (headGroupRef.current) {
        headGroupRef.current.setAttribute(
          "transform",
          `translate(${current.headX.toFixed(2)}, ${current.headY.toFixed(2)}) rotate(${current.headTilt.toFixed(2)} 100 84)`
        );
      }

      if (leftPupilRef.current) {
        leftPupilRef.current.setAttribute(
          "transform",
          `translate(${current.px.toFixed(2)}, ${current.py.toFixed(2)})`
        );
      }

      if (rightPupilRef.current) {
        rightPupilRef.current.setAttribute(
          "transform",
          `translate(${current.px.toFixed(2)}, ${current.py.toFixed(2)})`
        );
      }

      const lidScale = isBlinking ? 1 : 0;
      if (leftLidRef.current) {
        leftLidRef.current.style.transform = `scaleY(${lidScale})`;
      }
      if (rightLidRef.current) {
        rightLidRef.current.style.transform = `scaleY(${lidScale})`;
      }

      if (waveArmRef.current) {
        waveArmRef.current.setAttribute(
          "transform",
          `rotate(${current.wave.toFixed(2)} 146 138)`
        );
      }

      if (antennaGlowRef.current) {
        antennaGlowRef.current.setAttribute(
          "opacity",
          Math.max(0.08, current.glow).toFixed(3)
        );
        antennaGlowRef.current.setAttribute(
          "r",
          (10 + current.glow * 9).toFixed(2)
        );
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(blinkTimeoutId);
      window.clearTimeout(blinkEndTimeoutId);
      if (!isTouchOnly) {
        window.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, [prefersReduced, formRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className="relative h-[188px] w-[176px] shrink-0 select-none sm:h-[212px] sm:w-[198px]"
    >
      <svg
        viewBox="0 0 200 214"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="h-full w-full overflow-visible"
      >
        {/* Soft grounded paper shadow */}
        <ellipse
          ref={shadowRef}
          cx="100"
          cy="196"
          rx="46"
          ry="7"
          fill="#161513"
          opacity="0.09"
        />

        <g ref={wholeGroupRef}>
          {/* Left arm (gentle rest) */}
          <g>
            <path
              d="M 54 138 C 40 140, 34 152, 38 164"
              stroke="#161513"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
            <circle
              cx="38"
              cy="166"
              r="5.5"
              fill="#EFEAE0"
              stroke="#161513"
              strokeWidth="2.2"
            />
          </g>

          {/* Right arm (waves on hover) */}
          <g ref={waveArmRef}>
            <path
              d="M 146 138 C 160 136, 166 124, 164 112"
              stroke="#161513"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
            <circle
              cx="164"
              cy="110"
              r="5.5"
              fill="#EFEAE0"
              stroke="#161513"
              strokeWidth="2.2"
            />
          </g>

          {/* Tiny feet */}
          <rect
            x="76"
            y="174"
            width="16"
            height="11"
            rx="5"
            fill="#EFEAE0"
            stroke="#161513"
            strokeWidth="2.2"
          />
          <rect
            x="108"
            y="174"
            width="16"
            height="11"
            rx="5"
            fill="#EFEAE0"
            stroke="#161513"
            strokeWidth="2.2"
          />

          {/* Small body */}
          <rect
            x="60"
            y="128"
            width="80"
            height="50"
            rx="16"
            fill="#EFEAE0"
            stroke="#161513"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* Hand-made chest panel */}
          <rect
            x="76"
            y="141"
            width="48"
            height="24"
            rx="5"
            fill="#F6F2EB"
            stroke="#161513"
            strokeWidth="1.6"
          />
          <circle cx="89" cy="153" r="2.8" fill="#C24124" />
          <line
            x1="98"
            y1="153"
            x2="114"
            y2="153"
            stroke="#161513"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Neck connector */}
          <rect
            x="91"
            y="117"
            width="18"
            height="13"
            rx="3"
            fill="#E7E0D3"
            stroke="#161513"
            strokeWidth="2.1"
          />

          {/* Head group (tilts slightly toward cursor) */}
          <g ref={headGroupRef}>
            {/* Antenna stem + glowing vermilion tip */}
            <line
              x1="100"
              y1="44"
              x2="100"
              y2="24"
              stroke="#161513"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <circle
              ref={antennaGlowRef}
              cx="100"
              cy="19"
              r="12"
              fill="#C24124"
              opacity="0.22"
            />
            <circle
              cx="100"
              cy="19"
              r="6"
              fill="#C24124"
              stroke="#161513"
              strokeWidth="2"
            />

            {/* Side ear knobs */}
            <rect
              x="36"
              y="72"
              width="10"
              height="24"
              rx="4"
              fill="#E7E0D3"
              stroke="#161513"
              strokeWidth="2.2"
            />
            <rect
              x="154"
              y="72"
              width="10"
              height="24"
              rx="4"
              fill="#E7E0D3"
              stroke="#161513"
              strokeWidth="2.2"
            />

            {/* Rounded square head */}
            <rect
              x="44"
              y="44"
              width="112"
              height="76"
              rx="24"
              fill="#EFEAE0"
              stroke="#161513"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Inner visor line */}
            <rect
              x="56"
              y="56"
              width="88"
              height="52"
              rx="14"
              fill="#F6F2EB"
              stroke="#161513"
              strokeWidth="1.6"
            />

            {/* Eyes: happy arcs after message send, expressive tracking eyes otherwise */}
            {isHappy ? (
              <g
                stroke="#C24124"
                strokeWidth="3.2"
                strokeLinecap="round"
                fill="none"
              >
                <path d="M 70 81 Q 80 69, 90 81" />
                <path d="M 110 81 Q 120 69, 130 81" />
              </g>
            ) : (
              <>
                {/* Left eye */}
                <g>
                  <circle
                    cx="80"
                    cy="79"
                    r="11.5"
                    fill="#F6F2EB"
                    stroke="#161513"
                    strokeWidth="1.8"
                  />
                  <g ref={leftPupilRef}>
                    <circle cx="80" cy="79" r="5.6" fill="#C24124" />
                    <circle cx="78" cy="76.5" r="1.8" fill="#F6F2EB" />
                  </g>
                  <rect
                    ref={leftLidRef}
                    x="67"
                    y="66"
                    width="26"
                    height="26"
                    rx="11"
                    fill="#F6F2EB"
                    style={{
                      transformBox: "fill-box",
                      transformOrigin: "center top",
                      transform: "scaleY(0)",
                      transition: "transform 0.08s ease-out",
                    }}
                  />
                </g>

                {/* Right eye */}
                <g>
                  <circle
                    cx="120"
                    cy="79"
                    r="11.5"
                    fill="#F6F2EB"
                    stroke="#161513"
                    strokeWidth="1.8"
                  />
                  <g ref={rightPupilRef}>
                    <circle cx="120" cy="79" r="5.6" fill="#C24124" />
                    <circle cx="118" cy="76.5" r="1.8" fill="#F6F2EB" />
                  </g>
                  <rect
                    ref={rightLidRef}
                    x="107"
                    y="66"
                    width="26"
                    height="26"
                    rx="11"
                    fill="#F6F2EB"
                    style={{
                      transformBox: "fill-box",
                      transformOrigin: "center top",
                      transform: "scaleY(0)",
                      transition: "transform 0.08s ease-out",
                    }}
                  />
                </g>
              </>
            )}

            {/* Little friendly smile */}
            <path
              d={
                isHappy
                  ? "M 88 94 Q 100 104, 112 94"
                  : "M 92 95 Q 100 100, 108 95"
              }
              stroke="#161513"
              strokeWidth="2.1"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
