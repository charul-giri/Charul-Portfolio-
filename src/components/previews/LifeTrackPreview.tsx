"use client";

import { Cpu, Lock, Mic, Server } from "lucide-react";

export function LifeTrackPreview() {
  return (
    <div
      className="relative w-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 sm:p-6"
      role="img"
      aria-label="Architectural diagram of Life Track offline AI personal productivity assistant using Flask, NLP, Whisper, transformers, encrypted local storage, and future ESP32 integration"
    >
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--text)]" />
          <span className="h-2 w-2 rounded-full border border-[var(--text)]" />
          <span className="ml-1 font-mono text-[11px] tracking-[0.06em] text-[var(--text-subtle)]">
            offline://life-track
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--accent-ink)]">
          <Lock className="h-2.5 w-2.5" />
          On-device
        </span>
      </div>

      <div className="my-4 bg-[var(--bg)] p-3 sm:p-4">
        <svg viewBox="0 0 420 148" className="h-auto w-full" aria-hidden="true">
          <rect
            x="10"
            y="10"
            width="400"
            height="128"
            fill="none"
            stroke="rgba(194,65,36,0.4)"
            strokeWidth="1"
            strokeDasharray="4 5"
          />
          <text
            x="22"
            y="26"
            fill="#A6351C"
            fontSize="8.5"
            fontFamily="var(--font-dm-mono), monospace"
            letterSpacing="1.2"
          >
            PRIVACY-FIRST LOCAL PROCESSING
          </text>

          <path
            d="M 118 78 L 164 78"
            stroke="#C24124"
            strokeWidth="1.5"
            strokeDasharray="4 5"
            className="flow-line"
          />
          <path
            d="M 256 78 L 302 78"
            stroke="#C24124"
            strokeWidth="1.5"
            strokeDasharray="4 5"
            className="flow-line"
          />

          <rect
            x="26"
            y="50"
            width="92"
            height="56"
            fill="#EFEAE0"
            stroke="#161513"
            strokeWidth="1.2"
          />
          <text
            x="72"
            y="74"
            textAnchor="middle"
            fill="#161513"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="var(--font-manrope), sans-serif"
          >
            Whisper
          </text>
          <text
            x="72"
            y="90"
            textAnchor="middle"
            fill="#645E55"
            fontSize="8.5"
            fontFamily="var(--font-dm-mono), monospace"
          >
            voice input
          </text>

          <rect
            x="164"
            y="46"
            width="92"
            height="64"
            fill="#161513"
            stroke="#161513"
            strokeWidth="1.2"
          />
          <text
            x="210"
            y="74"
            textAnchor="middle"
            fill="#F6F2EB"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-manrope), sans-serif"
          >
            Flask + NLP
          </text>
          <text
            x="210"
            y="91"
            textAnchor="middle"
            fill="#E07C64"
            fontSize="8.5"
            fontFamily="var(--font-dm-mono), monospace"
          >
            transformers
          </text>

          <rect
            x="302"
            y="50"
            width="92"
            height="56"
            fill="#EFEAE0"
            stroke="#161513"
            strokeWidth="1.2"
          />
          <text
            x="348"
            y="74"
            textAnchor="middle"
            fill="#161513"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-manrope), sans-serif"
          >
            Encrypted
          </text>
          <text
            x="348"
            y="90"
            textAnchor="middle"
            fill="#645E55"
            fontSize="8.5"
            fontFamily="var(--font-dm-mono), monospace"
          >
            local store
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2 border-t border-[var(--border)] pt-3 text-[11px] text-[var(--text-muted)]">
        <div className="flex items-center gap-1.5">
          <Mic className="h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
          <span className="truncate font-mono">Whisper</span>
        </div>
        <div className="flex items-center justify-center gap-1.5">
          <Server className="h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
          <span className="truncate font-mono">Flask</span>
        </div>
        <div className="flex items-center justify-end gap-1.5">
          <Cpu className="h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" />
          <span className="truncate font-mono">ESP32</span>
        </div>
      </div>
    </div>
  );
}
