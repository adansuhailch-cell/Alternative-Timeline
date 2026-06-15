import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Wand2 } from "lucide-react";
import { useState } from "react";
import { toast, Toaster } from "sonner";

import { DashboardGrid } from "@/components/dashboard/DashboardGrid";
import { TimelineTrack } from "@/components/timeline/TimelineTrack";
import { generateTimeline } from "@/lib/timeline.functions";
import type { Timeline } from "@/lib/timeline.schema";

export const Route = createFileRoute("/compare")({
  head: () => ({
    meta: [
      { title: "Compare Timelines — Alternate Timeline Simulator" },
      { name: "description", content: "See your current life and an alternate path side by side." },
    ],
  }),
  component: Compare,
});

function Delta({ label, a, b }: { label: string; a: number; b: number }) {
  const d = b - a;
  const sign = d > 0 ? "+" : "";
  const color = d > 0 ? "text-emerald-400" : d < 0 ? "text-rose-400" : "text-muted-foreground";
  return (
    <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className={`font-display text-sm font-semibold ${color}`}>{sign}{d}</span>
    </div>
  );
}

function Column({ title, kicker, t }: { title: string; kicker: string; t: Timeline }) {
  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{kicker}</div>
        <h2 className="font-display text-xl font-semibold sm:text-2xl">{title}</h2>
      </div>
      <DashboardGrid d={t.dashboard} />
      <TimelineTrack milestones={t.milestones} />
    </div>
  );
}

function Compare() {
  const [current, setCurrent] = useState("");
  const [alternate, setAlternate] = useState("");
  const [a, setA] = useState<Timeline | null>(null);
  const [b, setB] = useState<Timeline | null>(null);
  const gen = useServerFn(generateTimeline);

  const mutation = useMutation({
    mutationFn: async () => {
      const [r1, r2] = await Promise.all([
        gen({ data: { decision: `My current path: ${current}` } }),
        gen({ data: { decision: alternate } }),
      ]);
      return [r1.timeline as Timeline, r2.timeline as Timeline] as const;
    },
    onSuccess: ([x, y]) => { setA(x); setB(y); },
    onError: () => toast.error("Couldn't generate the comparison. Try again."),
  });

  return (
    <div className="space-y-10">
      <Toaster position="top-center" theme="dark" />
      <section className="space-y-4 pt-6 text-center">
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Comparison Mode</div>
        <h1 className="font-display text-3xl font-semibold sm:text-5xl">Current life <span className="text-gradient">vs</span> alternate</h1>
        <p className="mx-auto max-w-xl text-muted-foreground">Describe your current trajectory and the alternate one. We'll generate both and put them side by side.</p>
      </section>

      <div className="glass-strong mx-auto grid max-w-4xl gap-4 p-4 sm:grid-cols-2 sm:p-6">
        <textarea value={current} onChange={(e) => setCurrent(e.target.value)} rows={3} placeholder="Your current path (e.g. designer in NYC, kids)" className="rounded-xl border border-white/10 bg-background/40 p-3 text-sm outline-none focus:border-white/30" />
        <textarea value={alternate} onChange={(e) => setAlternate(e.target.value)} rows={3} placeholder="The alternate (e.g. what if I'd moved to Tokyo)" className="rounded-xl border border-white/10 bg-background/40 p-3 text-sm outline-none focus:border-white/30" />
        <div className="sm:col-span-2 flex justify-end">
          <button
            onClick={() => mutation.mutate()}
            disabled={mutation.isPending || current.trim().length < 3 || alternate.trim().length < 3}
            className="inline-flex items-center gap-2 rounded-full bg-aurora px-5 py-2.5 text-sm font-semibold text-white glow disabled:opacity-50"
          >
            {mutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
            {mutation.isPending ? "Generating both…" : "Compare paths"}
          </button>
        </div>
      </div>

      {a && b && (
        <>
          <div className="glass mx-auto grid max-w-2xl gap-2 p-4 sm:grid-cols-4">
            <Delta label="Wealth" a={a.dashboard.wealthScore} b={b.dashboard.wealthScore} />
            <Delta label="Happiness" a={a.dashboard.happinessScore} b={b.dashboard.happinessScore} />
            <Delta label="Health" a={a.dashboard.healthScore} b={b.dashboard.healthScore} />
            <Delta label="Relationships" a={a.dashboard.relationshipScore} b={b.dashboard.relationshipScore} />
          </div>
          <div className="grid gap-10 lg:grid-cols-2">
            <Column kicker="Current Path" title={a.archetype} t={a} />
            <Column kicker="Alternate Path" title={b.archetype} t={b} />
          </div>
        </>
      )}
    </div>
  );
}
