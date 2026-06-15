import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import { useState } from "react";

import { sfx } from "@/lib/sound";
import type { Timeline } from "@/lib/timeline.schema";

type Milestone = Timeline["milestones"][number];

const MOOD_COLOR: Record<Milestone["mood"], string> = {
  hopeful: "from-cyan-400/30 to-indigo-500/30",
  intense: "from-fuchsia-500/30 to-rose-500/30",
  joyful: "from-amber-300/30 to-pink-400/30",
  reflective: "from-indigo-400/30 to-slate-400/30",
  triumphant: "from-violet-400/40 to-cyan-400/30",
  bittersweet: "from-rose-300/30 to-indigo-400/30",
};

export function MilestoneCard({ m, index, defaultOpen }: { m: Milestone; index: number; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen ?? index === 0);

  return (
    <motion.article
      id={`milestone-${m.age}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="relative scroll-mt-28"
    >
      {/* Spine dot */}
      <div className="absolute left-0 top-6 hidden -translate-x-1/2 sm:block">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-aurora glow">
          <span className="font-display text-sm font-bold text-white">{m.age}</span>
        </div>
      </div>

      <div className={`glass relative ml-0 overflow-hidden sm:ml-12`}>
        <div className={`absolute inset-0 -z-10 bg-gradient-to-br opacity-40 ${MOOD_COLOR[m.mood]}`} />
        <button
          onClick={() => {
            setOpen((o) => {
              if (!o) sfx.unfold();
              return !o;
            });
          }}
          className="flex w-full items-start justify-between gap-4 p-5 text-left"
        >
          <div className="flex-1">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
              <span className="sm:hidden font-display text-base font-bold text-foreground">Age {m.age}</span>
              <span className="hidden sm:inline">Age {m.age}</span>
              <span>·</span>
              <span className="capitalize">{m.mood}</span>
            </div>
            <h3 className="mt-1 font-display text-xl font-semibold sm:text-2xl">{m.title}</h3>
          </div>
          <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown className="h-5 w-5 text-muted-foreground" />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="space-y-4 px-5 pb-5">
                <p className="text-sm leading-relaxed text-foreground/90">{m.narrative}</p>
                <div className="flex flex-wrap gap-2">
                  {m.achievements.map((a) => (
                    <span
                      key={a}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs"
                    >
                      <Sparkles className="h-3 w-3 text-accent" />
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export function TimelineTrack({ milestones }: { milestones: Milestone[] }) {
  return (
    <div className="relative space-y-4">
      <div className="absolute left-5 top-0 bottom-0 hidden w-px bg-gradient-to-b from-transparent via-white/20 to-transparent sm:block" />
      {milestones.map((m, i) => (
        <MilestoneCard key={m.age} m={m} index={i} />
      ))}
    </div>
  );
}
