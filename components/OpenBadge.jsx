"use client";

import { useEffect, useState } from "react";
import { useLang } from "./LanguageProvider";
import { openState } from "@/lib/hours";

/**
 * Live opening status calculated in Asia/Kolkata across Lunch & Dinner sessions.
 * suppressHydrationWarning covers the rare minute-boundary mismatch.
 */
export default function OpenBadge({ showMeta = true }) {
  const { lang, t } = useLang();
  const [state, setState] = useState(() => openState());

  useEffect(() => {
    const tick = () => setState(openState());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const open = state.open;
  const targetTime = open
    ? state.closesLabel?.[lang] || t.open.closeTime
    : state.opensLabel?.[lang] || t.open.openTime;
  const meta = open
    ? t.open.closesAt.replace("{time}", targetTime)
    : t.open.opensAt.replace("{time}", targetTime);

  return (
    <span
      className={`open-badge ${open ? "is-open" : "is-closed"}`}
      role="status"
      suppressHydrationWarning
      aria-label={`${t.open.statusLabel}: ${open ? t.open.openNow : t.open.closed}, ${meta}`}
    >
      <span className="open-badge__dot" aria-hidden="true" />
      <span suppressHydrationWarning>{open ? t.open.openNow : t.open.closed}</span>
      {showMeta && (
        <span className="open-badge__meta" suppressHydrationWarning>
          · {meta}
        </span>
      )}
    </span>
  );
}
