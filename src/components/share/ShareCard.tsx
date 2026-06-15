import { toPng } from "html-to-image";
import { Download, Sparkles } from "lucide-react";
import { useRef, useState } from "react";

import { sfx } from "@/lib/sound";
import type { Timeline } from "@/lib/timeline.schema";

export function ShareCard({ t }: { t: Timeline }) {
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);

  async function download() {
    if (!ref.current) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(ref.current, { pixelRatio: 2, cacheBust: true });
      const link = document.createElement("a");
      link.download = "alternate-timeline.png";
      link.href = dataUrl;
      link.click();
      sfx.unlock();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <div
        ref={ref}
        className="relative overflow-hidden rounded-3xl p-8"
        style={{
          background: "linear-gradient(135deg, oklch(0.2 0.08 285), oklch(0.18 0.1 220) 60%, oklch(0.22 0.1 330))",
          color: "white",
          width: "100%",
          maxWidth: 640,
        }}
      >
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full opacity-40 blur-3xl"
             style={{ background: "linear-gradient(135deg, oklch(0.7 0.2 285), oklch(0.7 0.2 330))" }} />
        <div className="relative">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] opacity-80">
            <Sparkles className="h-3 w-3" /> Alternate Timeline
          </div>
          <h3 className="mt-3 font-display text-2xl font-semibold leading-tight">{t.decision}</h3>
          <p className="mt-3 line-clamp-3 text-sm opacity-90">{t.summary}</p>

          <div className="mt-6 grid grid-cols-4 gap-3">
            {[
              ["Wealth", t.dashboard.wealthScore],
              ["Joy", t.dashboard.happinessScore],
              ["Health", t.dashboard.healthScore],
              ["Bonds", t.dashboard.relationshipScore],
            ].map(([l, v]) => (
              <div key={l as string} className="rounded-xl border border-white/15 bg-white/5 p-3 text-center">
                <div className="font-display text-xl font-semibold">{v}</div>
                <div className="text-[10px] uppercase tracking-widest opacity-70">{l}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between text-xs opacity-80">
            <span>Archetype · {t.archetype}</span>
            <span>alternatetimeline.app</span>
          </div>
        </div>
      </div>

      <button
        onClick={download}
        disabled={busy}
        className="glass inline-flex items-center gap-2 px-4 py-2 text-sm transition-transform hover:scale-105 disabled:opacity-50"
      >
        <Download className="h-4 w-4" /> {busy ? "Rendering…" : "Download share card"}
      </button>
    </div>
  );
}
