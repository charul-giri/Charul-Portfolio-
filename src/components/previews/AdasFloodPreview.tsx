"use client";

export function AdasFloodPreview() {
  return (
    <div
      className="relative w-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 sm:p-6"
      role="img"
      aria-label="Conceptual diagram for ADAS Module showing real-time YOLOv5 object detection on a road scene with custom Roboflow dataset training and EDA"
    >
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-subtle)]">
          Real-Time Detection Frame
        </span>
        <span className="border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--accent-ink)]">
          YOLOv5
        </span>
      </div>

      <div className="my-4 border border-[var(--border)] bg-[var(--bg)]">
        <svg viewBox="0 0 420 190" className="h-auto w-full" aria-hidden="true">
          <defs>
            <pattern
              id="adas-paper-grid"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="rgba(22,21,19,0.06)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="420" height="190" fill="url(#adas-paper-grid)" />

          {/* Perspective roadway */}
          <path
            d="M 62 190 L 172 34 L 248 34 L 358 190 Z"
            fill="rgba(22,21,19,0.035)"
            stroke="#161513"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <line
            x1="210"
            y1="40"
            x2="210"
            y2="184"
            stroke="#161513"
            strokeOpacity="0.28"
            strokeDasharray="7 7"
            strokeWidth="1"
          />

          {/* Object detection bounding box A */}
          <rect
            x="148"
            y="88"
            width="104"
            height="62"
            fill="rgba(194,65,36,0.09)"
            stroke="#C24124"
            strokeWidth="1.5"
          />
          <rect x="148" y="70" width="68" height="18" fill="#C24124" />
          <text
            x="156"
            y="82"
            fill="#FAF7F2"
            fontSize="9"
            fontFamily="var(--font-dm-mono), monospace"
          >
            object_01
          </text>

          {/* Object detection bounding box B */}
          <rect
            x="266"
            y="108"
            width="78"
            height="48"
            fill="none"
            stroke="#161513"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <rect x="266" y="92" width="62" height="16" fill="#161513" />
          <text
            x="273"
            y="103"
            fill="#F6F2EB"
            fontSize="8.5"
            fontFamily="var(--font-dm-mono), monospace"
          >
            object_02
          </text>

          {/* Corner labels */}
          <text
            x="16"
            y="24"
            fill="#645E55"
            fontSize="9"
            fontFamily="var(--font-dm-mono), monospace"
          >
            CUSTOM DATASET · ROBOFLOW
          </text>
          <text
            x="16"
            y="38"
            fill="#A6351C"
            fontSize="9"
            fontFamily="var(--font-dm-mono), monospace"
          >
            EDA + AI OPTIMIZATION
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2 border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
        <span className="truncate">YOLOv5</span>
        <span className="truncate text-center">Roboflow</span>
        <span className="truncate text-right text-[var(--accent-ink)]">
          EDA
        </span>
      </div>
    </div>
  );
}
