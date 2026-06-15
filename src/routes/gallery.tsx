import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";

import { TimelineResult } from "@/components/result/TimelineResult";
import { GALLERY } from "@/data/gallery";
import type { Timeline } from "@/lib/timeline.schema";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Community Gallery — Alternate Timeline Simulator" },
      { name: "description", content: "Browse beautifully crafted alternate timelines from the community." },
    ],
  }),
  component: Gallery,
});

function Gallery() {
  const [active, setActive] = useState<Timeline | null>(null);

  if (active) {
    return (
      <div className="space-y-6 pt-6">
        <button onClick={() => setActive(null)} className="text-sm text-muted-foreground hover:text-foreground">
          ← Back to gallery
        </button>
        <TimelineResult t={active} />
      </div>
    );
  }

  return (
    <div className="space-y-10 pt-6">
      <section className="text-center">
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Community Gallery</div>
        <h1 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">Lives that <span className="text-gradient">almost happened</span></h1>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">A curated set of alternate timelines. Tap one to read the whole life.</p>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY.map((g, i) => (
          <motion.button
            key={g.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            onClick={() => setActive(g.timeline)}
            className="glass group relative overflow-hidden p-5 text-left transition-transform hover:-translate-y-1"
          >
            <div className="text-xs uppercase tracking-widest text-muted-foreground">By {g.author}</div>
            <h3 className="mt-2 font-display text-lg font-semibold">{g.timeline.decision}</h3>
            <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{g.timeline.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1">{g.timeline.archetype}</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1">Joy {g.timeline.dashboard.happinessScore}</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1">Wealth {g.timeline.dashboard.wealthScore}</span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
