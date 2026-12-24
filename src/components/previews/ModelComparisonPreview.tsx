"use client";

export function ModelComparisonPreview() {
  const models = [
    "Logistic Regression",
    "Naive Bayes",
    "KNN",
    "SVM",
    "Decision Trees",
  ];

  return (
    <div
      className="relative w-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 sm:p-6"
      role="img"
      aria-label="Illustrative evaluation framework diagram for ML Model Comparison dashboard showing qualitative ROC curve geometry and five classification algorithms"
    >
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-subtle)]">
          Evaluation Dashboard
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-subtle)]">
          Illustrative only
        </span>
      </div>

      <div className="my-4 grid grid-cols-1 gap-3 sm:grid-cols-[1.2fr_1fr]">
        <div className="border border-[var(--border)] bg-[var(--bg)] p-3.5">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-subtle)]">
            <span>ROC Geometry</span>
            <span className="text-[var(--accent-ink)]">TPR / FPR</span>
          </div>
          <svg viewBox="0 0 220 132" className="h-auto w-full" aria-hidden="true">
            <line
              x1="24"
              y1="14"
              x2="24"
              y2="114"
              stroke="#161513"
              strokeWidth="1.2"
            />
            <line
              x1="24"
              y1="114"
              x2="206"
              y2="114"
              stroke="#161513"
              strokeWidth="1.2"
            />
            <line
              x1="24"
              y1="64"
              x2="206"
              y2="64"
              stroke="rgba(22,21,19,0.08)"
              strokeDasharray="3 4"
            />
            <line
              x1="115"
              y1="14"
              x2="115"
              y2="114"
              stroke="rgba(22,21,19,0.08)"
              strokeDasharray="3 4"
            />
            <line
              x1="24"
              y1="114"
              x2="206"
              y2="14"
              stroke="rgba(22,21,19,0.28)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <path
              d="M 24 114 C 46 80, 96 42, 206 14"
              fill="none"
              stroke="rgba(22,21,19,0.34)"
              strokeWidth="1.2"
            />
            <path
              d="M 24 114 C 40 62, 82 32, 206 14"
              fill="none"
              stroke="#4B4740"
              strokeWidth="1.4"
            />
            <path
              d="M 24 114 C 34 38, 66 20, 206 14"
              fill="none"
              stroke="#C24124"
              strokeWidth="2.1"
            />
            <path
              d="M 24 114 C 34 38, 66 20, 206 14 L 206 114 Z"
              fill="rgba(194,65,36,0.08)"
            />
            <text
              x="115"
              y="128"
              textAnchor="middle"
              fill="#645E55"
              fontSize="8.5"
              fontFamily="var(--font-dm-mono), monospace"
            >
              False Positive Rate
            </text>
            <text
              x="10"
              y="64"
              textAnchor="middle"
              fill="#645E55"
              fontSize="8.5"
              fontFamily="var(--font-dm-mono), monospace"
              transform="rotate(-90 10 64)"
            >
              TPR
            </text>
          </svg>
        </div>

        <div className="flex flex-col justify-between border border-[var(--border)] bg-[var(--bg)] p-3.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-subtle)]">
            5 Classifiers
          </span>
          <ul className="mt-2 divide-y divide-[var(--border)]">
            {models.map((name, idx) => (
              <li
                key={name}
                className="flex items-center justify-between py-1.5 text-[11px] text-[var(--text-muted)]"
              >
                <span className="truncate">{name}</span>
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                    idx === 0 || idx === 3
                      ? "bg-[var(--accent)]"
                      : "bg-[var(--border-strong)]"
                  }`}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
        <span>Metrics:</span>
        <span className="border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[10px] text-[var(--text)]">
          Accuracy
        </span>
        <span className="border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[10px] text-[var(--text)]">
          F1-score
        </span>
        <span className="border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] text-[var(--accent-ink)]">
          ROC-AUC
        </span>
      </div>
    </div>
  );
}
