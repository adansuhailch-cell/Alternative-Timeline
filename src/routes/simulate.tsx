import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useSearch } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { motion } from "framer-motion";
import { Loader2, Sparkles, Wand2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast, Toaster } from "sonner";
import { z } from "zod";

import { TimelineResult } from "@/components/result/TimelineResult";
import { SUGGESTED_PROMPTS } from "@/data/suggested-prompts";
import { sfx } from "@/lib/sound";
import { generateTimeline } from "@/lib/timeline.functions";
import type { Timeline } from "@/lib/timeline.schema";

const STORAGE_KEY = "ats:last-timeline";
const searchSchema = z.object({ q: z.string().optional() });

export const Route = createFileRoute("/simulate")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Simulate — Alternate Timeline Simulator" },
      { name: "description", content: "Generate an alternate future timeline from a single life decision." },
    ],
  }),
  component: Simulate,
});

function Simulate() {
  const search = useSearch({ from: "/simulate" });
  const [decision, setDecision] = useState(search.q ?? "");
  const [timeline, setTimeline] = useState<Timeline | null>(null);
  const gen = useServerFn(generateTimeline);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try { setTimeline(JSON.parse(raw)); } catch { /* ignore */ }
    }
  }, []);

  const mutation = useMutation({
    mutationFn: async (q: string) => {
      const res = await gen({ data: { decision: q } });
      return res.timeline as Timeline;
    },
    onSuccess: (t) => {
      setTimeline(t);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(t));
      sfx.unlock();
      setTimeout(() => document.getElementById("result-top")?.scrollIntoView({ behavior: "smooth" }), 100);
    },
    onError: (err: Error) => {
      const m = err.message;
      if (m.includes("RATE_LIMIT")) toast.error("Too many requests. Take a breath and try again.");
      else if (m.includes("CREDITS")) toast.error("AI credits exhausted on this workspace.");
      else toast.error("Couldn't generate this timeline. Try a different decision.");
    },
  });

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (decision.trim().length < 3) return;
    sfx.whoosh();
    mutation.mutate(decision.trim());
  };

  return (
    <div className="space-y-10">
      <Toaster position="top-center" theme="dark" />

      <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pt-6">
        <div className="text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Step 1</div>
          <h1 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
            What if<span className="text-gradient">…?</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Type a life decision, choice, or hypothetical. The longer the question, the richer the alternate future.
          </p>
        </div>

        <form onSubmit={submit} className="glass-strong mx-auto max-w-3xl space-y-4 p-4 sm:p-6">
          <textarea
            value={decision}
            onChange={(e) => setDecision(e.target.value)}
            placeholder="What if I became a game developer at 19?"
            rows={3}
            className="w-full resize-none rounded-xl border border-white/10 bg-background/40 p-4 text-base outline-none placeholder:text-muted-foreground/60 focus:border-white/30"
          />
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_PROMPTS.slice(0, 5).map((p) => (
              <button
                type="button"
                key={p}
                onClick={() => { setDecision(p); sfx.hover(); }}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
              >
                {p}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-3">
            <div className="text-xs text-muted-foreground">{decision.length} / 500</div>
            <button
              type="submit"
              disabled={mutation.isPending || decision.trim().length < 3}
              className="inline-flex items-center gap-2 rounded-full bg-aurora px-5 py-2.5 text-sm font-semibold text-white glow transition-transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            >
              {mutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
              {mutation.isPending ? "Simulating…" : "Generate timeline"}
            </button>
          </div>
        </form>
      </motion.section>

      {mutation.isPending && (
        <div className="mx-auto max-w-3xl space-y-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="glass h-20 animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
          ))}
          <div className="text-center text-xs text-muted-foreground">
            <Sparkles className="mr-1 inline h-3 w-3" /> Composing a life that never was…
          </div>
        </div>
      )}

      {timeline && !mutation.isPending && (
        <>
          <div id="result-top" />
          <TimelineResult t={timeline} />
        </>
      )}
    </div>
  );
}
