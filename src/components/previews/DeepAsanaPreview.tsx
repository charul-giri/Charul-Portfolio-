"use client";

export function DeepAsanaPreview() {
  return (
    <div
      className="relative w-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 sm:p-6"
      role="img"
      aria-label="Conceptual diagram for Deep Asana showing full HD video frame extraction, CNN spatial features, and RNN temporal sequence modeling"
    >
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-subtle)]">
          Full HD Video Pipeline
        </span>
        <span className="font-mono text-[11px] font-medium text-[var(--accent-ink)]">
          CNN → RNN
        </span>
      </div>

      <div className="my-4 grid grid-cols-1 gap-3 sm:grid-cols-[1.15fr_1fr]">
        <div className="relative flex min-h-[168px] items-center justify-center border border-[var(--border)] bg-[var(--bg)] p-3">
          <span className="absolute left-2 top-2 h-2.5 w-2.5 border-l border-t border-[var(--text)]" />
          <span className="absolute right-2 top-2 h-2.5 w-2.5 border-r border-t border-[var(--text)]" />
          <span className="absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-[var(--text)]" />
          <span className="absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-[var(--text)]" />

          <svg viewBox="0 0 180 150" className="h-36 w-auto" aria-hidden="true">
            <circle
              cx="90"
              cy="78"
              r="52"
              fill="none"
              stroke="rgba(22,21,19,0.12)"
              strokeDasharray="3 5"
            />
            <g
              stroke="#161513"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            >
              <line x1="90" y1="42" x2="90" y2="86" />
              <line x1="90" y1="54" x2="72" y2="34" />
              <line x1="90" y1="54" x2="108" y2="34" />
              <line x1="72" y1="34" x2="90" y2="18" />
              <line x1="108" y1="34" x2="90" y2="18" />
              <line x1="90" y1="86" x2="88" y2="132" />
              <line x1="90" y1="86" x2="118" y2="101" />
              <line x1="118" y1="101" x2="89" y2="110" />
            </g>

            {[
              [90, 32],
              [90, 18],
              [72, 34],
              [108, 34],
              [90, 54],
              [90, 86],
              [118, 101],
              [89, 110],
              [88, 132],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r={idx === 0 ? 7 : 3.2}
                fill={idx === 0 ? "#F6F2EB" : "#C24124"}
                stroke={idx === 0 ? "#161513" : "none"}
                strokeWidth={idx === 0 ? 1.8 : 0}
              />
            ))}
          </svg>
        </div>

        <div className="flex flex-col gap-3">
          <div className="border border-[var(--border)] bg-[var(--bg)] p-3">
            <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-subtle)]">
              <span>CNN Spatial</span>
              <span className="text-[var(--accent-ink)]">grid</span>
            </div>
            <div className="grid grid-cols-6 gap-1">
              {[
                0.12, 0.28, 0.65, 0.42, 0.16, 0.08,
                0.2, 0.72, 0.92, 0.56, 0.26, 0.1,
                0.16, 0.44, 0.8, 0.74, 0.36, 0.14,
                0.1, 0.22, 0.48, 0.32, 0.18, 0.08,
              ].map((opacity, idx) => (
                <span
                  key={idx}
                  className="aspect-square"
                  style={{
                    backgroundColor:
                      opacity > 0.6
                        ? `rgba(194, 65, 36, ${opacity * 0.85})`
                        : `rgba(22, 21, 19, ${opacity * 0.55})`,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="border border-[var(--border)] bg-[var(--bg)] p-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-subtle)]">
              RNN Temporal Steps
            </span>
            <div className="mt-2.5 grid grid-cols-4 gap-1.5">
              {["t-3", "t-2", "t-1", "t"].map((step, i) => (
                <div
                  key={step}
                  className={`border py-1.5 text-center font-mono text-[10px] ${
                    i === 3
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[#faf7f2]"
                      : "border-[var(--border)] text-[var(--text-muted)]"
                  }`}
                >
                  {step}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
        <span>Video Frames</span>
        <span className="text-[var(--text-subtle)]">→</span>
        <span>CNN Features</span>
        <span className="text-[var(--text-subtle)]">→</span>
        <span className="text-[var(--accent-ink)]">RNN Pose Sequence</span>
      </div>
    </div>
  );
}
