"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play, RotateCcw } from "lucide-react";

interface EditorialMotifProps {
  pointer: { x: number; y: number };
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface NetNode extends Vec3 {
  id: string;
  label: string;
  radius: number;
  kind: "input" | "hidden" | "accent" | "output";
}

interface NetEdge {
  from: number;
  to: number;
  accent?: boolean;
}

interface Projected {
  sx: number;
  sy: number;
  z: number;
  scale: number;
}

const NODES: NetNode[] = [
  // Input layer (3 nodes distributed in 3D space)
  { id: "x0", label: "x₀", x: -0.92, y: -0.58, z: 0.24, radius: 13, kind: "input" },
  { id: "x1", label: "x₁", x: -0.96, y: 0.04, z: -0.26, radius: 13, kind: "input" },
  { id: "x2", label: "x₂", x: -0.88, y: 0.62, z: 0.16, radius: 13, kind: "input" },

  // Hidden layer (arranged in a subtle 3D ring so 360° rotation feels deep)
  { id: "h1", label: "h₁", x: -0.04, y: -0.66, z: -0.34, radius: 13.5, kind: "hidden" },
  { id: "h2", label: "h₂", x: 0.05, y: 0.02, z: 0.44, radius: 16, kind: "accent" },
  { id: "h3", label: "h₃", x: -0.06, y: 0.68, z: -0.28, radius: 13.5, kind: "hidden" },
  { id: "h4", label: "h₄", x: 0.08, y: -0.18, z: -0.68, radius: 11.5, kind: "hidden" },

  // Output layer
  { id: "y0", label: "ŷ", x: 0.94, y: 0.0, z: 0.04, radius: 17, kind: "output" },
];

const EDGES: NetEdge[] = [
  // Input -> Hidden
  { from: 0, to: 3 },
  { from: 0, to: 4, accent: true },
  { from: 0, to: 6 },
  { from: 1, to: 3 },
  { from: 1, to: 4, accent: true },
  { from: 1, to: 5 },
  { from: 1, to: 6 },
  { from: 2, to: 4 },
  { from: 2, to: 5 },
  { from: 2, to: 6 },

  // Hidden cross links for spatial depth
  { from: 3, to: 4 },
  { from: 4, to: 5 },
  { from: 3, to: 6 },
  { from: 5, to: 6 },

  // Hidden -> Output
  { from: 3, to: 7 },
  { from: 4, to: 7, accent: true },
  { from: 5, to: 7 },
  { from: 6, to: 7 },
];

// Deterministic ambient data points around the sphere surface (Fibonacci lattice)
const SHELL_POINTS: Vec3[] = Array.from({ length: 28 }, (_, i) => {
  const n = 28;
  const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  const r = 1.24;
  return {
    x: r * Math.sin(phi) * Math.cos(theta),
    y: r * Math.cos(phi),
    z: r * Math.sin(phi) * Math.sin(theta),
  };
});

function buildRingPoints(
  radius: number,
  segments: number,
  axis: "equator" | "meridian-x" | "meridian-z" | "tilted"
): Vec3[] {
  const pts: Vec3[] = [];
  for (let i = 0; i <= segments; i += 1) {
    const a = (i / segments) * Math.PI * 2;
    const c = Math.cos(a) * radius;
    const s = Math.sin(a) * radius;
    if (axis === "equator") {
      pts.push({ x: c, y: 0, z: s });
    } else if (axis === "meridian-x") {
      pts.push({ x: c, y: s, z: 0 });
    } else if (axis === "meridian-z") {
      pts.push({ x: 0, y: s, z: c });
    } else {
      // Tilted decision-boundary ring
      const tilt = 0.52;
      pts.push({
        x: c,
        y: s * Math.sin(tilt),
        z: s * Math.cos(tilt),
      });
    }
  }
  return pts;
}

const RINGS = [
  { points: buildRingPoints(1.24, 64, "equator"), dashed: false, accent: false },
  { points: buildRingPoints(1.24, 64, "meridian-x"), dashed: true, accent: false },
  { points: buildRingPoints(1.24, 64, "meridian-z"), dashed: true, accent: false },
  { points: buildRingPoints(1.12, 64, "tilted"), dashed: true, accent: true },
];

function rotatePoint(p: Vec3, yaw: number, pitch: number): Vec3 {
  // Yaw around Y axis
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = p.x * cy + p.z * sy;
  const z1 = -p.x * sy + p.z * cy;

  // Pitch around X axis
  const cx = Math.cos(pitch);
  const sx = Math.sin(pitch);
  const y2 = p.y * cx - z1 * sx;
  const z2 = p.y * sx + z1 * cx;

  return { x: x1, y: y2, z: z2 };
}

function projectPoint(
  p: Vec3,
  cx: number,
  cy: number,
  unitScale: number
): Projected {
  const cameraDist = 4.2;
  const perspective = cameraDist / (cameraDist - p.z);
  return {
    sx: cx + p.x * unitScale * perspective,
    sy: cy + p.y * unitScale * perspective,
    z: p.z,
    scale: perspective,
  };
}

/**
 * True 360° interactive 3D drafting-ink neural network sphere.
 * Pure Canvas 2D + 3D rotation/projection math (zero external 3D bundle).
 * Supports smooth continuous auto-rotation, drag-to-orbit with inertia,
 * play/pause toggle, offscreen pause, and prefers-reduced-motion.
 */
export function EditorialMotif({ pointer }: EditorialMotifProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const angleRef = useRef<{ yaw: number; pitch: number }>({
    yaw: 0.42,
    pitch: 0.24,
  });
  const velRef = useRef<{ vy: number; vp: number }>({ vy: 0, vp: 0 });
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });
  const pointerTiltRef = useRef({ x: 0.5, y: 0.5 });
  const prefersReduced = Boolean(useReducedMotion());
  const autoRotateRef = useRef(!prefersReduced);
  const readoutRef = useRef<HTMLSpanElement | null>(null);

  const [autoRotateOverride, setAutoRotateOverride] = useState<boolean | null>(
    null
  );
  const autoRotate = autoRotateOverride ?? !prefersReduced;

  useEffect(() => {
    pointerTiltRef.current = pointer;
  }, [pointer]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = prefersReduced;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();
    let lastReadout = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawRing = (
      ring: (typeof RINGS)[number],
      yaw: number,
      pitch: number,
      cx: number,
      cy: number,
      unitScale: number
    ) => {
      const proj = ring.points.map((pt) =>
        projectPoint(rotatePoint(pt, yaw, pitch), cx, cy, unitScale)
      );

      ctx.lineWidth = ring.accent ? 1.05 : 0.85;
      ctx.setLineDash(ring.dashed ? [3, 5] : []);

      for (let i = 0; i < proj.length - 1; i += 1) {
        const a = proj[i];
        const b = proj[i + 1];
        const depth = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.08, Math.min(0.42, 0.24 + depth * 0.16));

        ctx.strokeStyle = ring.accent
          ? `rgba(194, 65, 36, ${alpha * 1.15})`
          : `rgba(22, 21, 19, ${alpha * 0.72})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!dragRef.current.active) {
        // Apply drag inertia
        angleRef.current.yaw += velRef.current.vy;
        angleRef.current.pitch += velRef.current.vp;
        velRef.current.vy *= 0.92;
        velRef.current.vp *= 0.92;

        // Continuous smooth 360° auto-rotation
        if (autoRotateRef.current) {
          angleRef.current.yaw += dt * 0.42;
        }

        // Clamp pitch softly to avoid flipping upside-down unexpectedly
        angleRef.current.pitch = Math.max(
          -1.2,
          Math.min(1.2, angleRef.current.pitch)
        );
      }

      const subtlePitch = reducedMotion
        ? 0
        : (pointerTiltRef.current.y - 0.5) * 0.16;
      const yaw = angleRef.current.yaw;
      const pitch = angleRef.current.pitch + subtlePitch;

      const cx = width / 2;
      const cy = height / 2;
      const unitScale = Math.min(width, height) * 0.34;

      ctx.clearRect(0, 0, width, height);

      // Faint orthographic crosshairs for drafting-plate look
      ctx.strokeStyle = "rgba(22, 21, 19, 0.065)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 6]);
      ctx.beginPath();
      ctx.moveTo(14, cy);
      ctx.lineTo(width - 14, cy);
      ctx.moveTo(cx, 14);
      ctx.lineTo(cx, height - 14);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw 3D wireframe sphere rings
      for (const ring of RINGS) {
        drawRing(ring, yaw, pitch, cx, cy, unitScale);
      }

      // Draw subtle shell data points sorted behind/around network
      const projShell = SHELL_POINTS.map((pt) =>
        projectPoint(rotatePoint(pt, yaw, pitch), cx, cy, unitScale)
      );
      for (const sp of projShell) {
        const depthAlpha = Math.max(0.1, Math.min(0.45, 0.25 + sp.z * 0.16));
        ctx.fillStyle = `rgba(22, 21, 19, ${depthAlpha})`;
        ctx.beginPath();
        ctx.arc(sp.sx, sp.sy, Math.max(1.1, 1.8 * sp.scale), 0, Math.PI * 2);
        ctx.fill();
      }

      // Project neural network nodes
      const projNodes = NODES.map((node, index) => ({
        node,
        index,
        ...projectPoint(rotatePoint(node, yaw, pitch), cx, cy, unitScale),
      }));

      // Project and depth-sort edges back-to-front
      const sortedEdges = EDGES.map((edge) => {
        const a = projNodes[edge.from];
        const b = projNodes[edge.to];
        return { edge, a, b, depth: (a.z + b.z) * 0.5 };
      }).sort((u, v) => u.depth - v.depth);

      for (const { edge, a, b, depth } of sortedEdges) {
        const alpha = Math.max(0.16, Math.min(0.95, 0.5 + depth * 0.34));
        ctx.strokeStyle = edge.accent
          ? `rgba(194, 65, 36, ${alpha})`
          : `rgba(22, 21, 19, ${alpha * 0.68})`;
        ctx.lineWidth = (edge.accent ? 1.5 : 1.05) * ((a.scale + b.scale) * 0.5);
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();

        // Subtle traveling signal pulse along accent pathways
        if (edge.accent && !reducedMotion) {
          const t = (now * 0.00055 + edge.from * 0.27) % 1;
          const px = a.sx + (b.sx - a.sx) * t;
          const py = a.sy + (b.sy - a.sy) * t;
          ctx.fillStyle = `rgba(194, 65, 36, ${Math.min(1, alpha + 0.15)})`;
          ctx.beginPath();
          ctx.arc(px, py, 2.4 * ((a.scale + b.scale) * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Painter's algorithm: draw nodes back-to-front
      const sortedNodes = [...projNodes].sort((u, v) => u.z - v.z);
      for (const p of sortedNodes) {
        const r = p.node.radius * p.scale * (width < 310 ? 0.85 : 1);
        const depthAlpha = Math.max(0.45, Math.min(1, 0.78 + p.z * 0.22));

        ctx.save();
        ctx.globalAlpha = depthAlpha;

        if (p.node.kind === "output") {
          ctx.strokeStyle = "rgba(194, 65, 36, 0.65)";
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, r + 5.5 * p.scale, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);

        if (p.node.kind === "accent") {
          ctx.fillStyle = "#C24124";
          ctx.strokeStyle = "#C24124";
        } else if (p.node.kind === "output") {
          ctx.fillStyle = "#161513";
          ctx.strokeStyle = "#161513";
        } else {
          ctx.fillStyle = "#F6F2EB";
          ctx.strokeStyle = "#161513";
        }

        ctx.lineWidth = p.node.kind === "input" ? 1.35 : 1.5;
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle =
          p.node.kind === "accent" || p.node.kind === "output"
            ? "#F6F2EB"
            : "#161513";
        ctx.font = `500 ${Math.max(8.5, Math.round(10 * p.scale))}px "DM Mono", ui-monospace, monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(p.node.label, p.sx, p.sy + 0.5);

        ctx.restore();
      }

      // Update live angle readout directly on DOM node (zero React re-renders!)
      if (readoutRef.current && now - lastReadout > 80) {
        lastReadout = now;
        const degYaw = (((yaw * 180) / Math.PI) % 360 + 360) % 360;
        const degPitch = (pitch * 180) / Math.PI;
        readoutRef.current.textContent = `yaw ${Math.round(degYaw)
          .toString()
          .padStart(3, "0")}° · pitch ${Math.round(degPitch)}°`;
      }

      if (isVisible) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          lastTime = performance.now();
          if (rafId === 0) rafId = window.requestAnimationFrame(render);
        } else if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );

    resize();
    observer.observe(canvas);
    rafId = window.requestAnimationFrame(render);

    window.addEventListener("resize", resize, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [prefersReduced]);

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    dragRef.current = {
      active: true,
      lastX: event.clientX,
      lastY: event.clientY,
    };
    velRef.current = { vy: 0, vp: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return;
    const dx = event.clientX - dragRef.current.lastX;
    const dy = event.clientY - dragRef.current.lastY;
    dragRef.current.lastX = event.clientX;
    dragRef.current.lastY = event.clientY;

    const vy = dx * 0.0085;
    const vp = dy * 0.0085;
    angleRef.current.yaw += vy;
    angleRef.current.pitch = Math.max(
      -1.2,
      Math.min(1.2, angleRef.current.pitch + vp)
    );
    velRef.current = { vy, vp };
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLCanvasElement>) => {
    dragRef.current.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleReset = () => {
    angleRef.current = { yaw: 0.42, pitch: 0.24 };
    velRef.current = { vy: 0, vp: 0 };
  };

  return (
    <div className="relative w-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 sm:p-6">
      {/* Plate header */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-subtle)]">
        <span>Fig. 01 — 3D Neural Sphere</span>
        <span className="text-[var(--accent-ink)]">Drag 360°</span>
      </div>

      {/* Interactive 3D drafting canvas */}
      <div className="relative mt-4 bg-[var(--bg)]">
        <span
          className="pointer-events-none absolute left-2 top-2 z-10 h-2.5 w-2.5 border-l border-t border-[var(--text-subtle)]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute right-2 top-2 z-10 h-2.5 w-2.5 border-r border-t border-[var(--text-subtle)]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-2 left-2 z-10 h-2.5 w-2.5 border-b border-l border-[var(--text-subtle)]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-2 right-2 z-10 h-2.5 w-2.5 border-b border-r border-[var(--text-subtle)]"
          aria-hidden="true"
        />

        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="img"
          aria-label="Interactive 3D neural network sphere model. Drag to rotate 360 degrees."
          className="block aspect-[38/31] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
        />
      </div>

      {/* Plate controls & live angle readout */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-subtle)]">
        <span ref={readoutRef} className="tabular-nums">
          yaw 024° · pitch 14°
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoRotateOverride(!autoRotate)}
            aria-label={autoRotate ? "Pause 3D rotation" : "Resume 3D rotation"}
            className="inline-flex h-7 items-center gap-1 border border-[var(--border)] bg-[var(--bg)] px-2 text-[var(--text-muted)] transition-colors hover:border-[var(--text)] hover:text-[var(--text)]"
          >
            {autoRotate ? (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                Spin
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset 3D angle"
            title="Reset angle"
            className="inline-flex h-7 w-7 items-center justify-center border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] transition-colors hover:border-[var(--text)] hover:text-[var(--text)]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
