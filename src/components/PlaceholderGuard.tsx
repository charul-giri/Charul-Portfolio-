"use client";

import { useEffect } from "react";
import { getUnfilledPlaceholders } from "@/data/content";

export function PlaceholderGuard() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;

    const missing = getUnfilledPlaceholders();
    if (missing.length === 0) return;

    const summary = missing
      .map((item) => `  • ${item.field}: ${item.value}`)
      .join("\n");

    console.warn(
      `[Portfolio Config] ${missing.length} placeholder or optional field(s) not yet configured in src/data/content.ts:\n${summary}`
    );
  }, []);

  return null;
}
