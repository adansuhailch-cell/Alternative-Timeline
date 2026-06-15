import { Link, createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

import { CHALLENGES, getTodaysChallenge } from "@/data/challenges";

export const Route = createFileRoute("/challenges")({
  head: () => ({
    meta: [
      { title: "Daily What-If Challenges — Alternate Timeline Simulator" },
      { name: "description", content: "A new what-if prompt every day. Explore the bizarre, the bold, the beautiful." },
    ],
  }),
  component: Challenges,
});

function Challenges() {
  const today = getTodaysChallenge();

  return (
    <div className="space-y-10 pt-6">
      <section className="text-center">
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Daily Challenges</div>
        <h1 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">A new <span className="text-gradient">what if</span> every day</h1>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">From the bizarre to the bold. Tap any prompt to simulate it.</p>
      </section>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  className="glass-strong relative overflow-hidden p-8 text-center sm:p-12">
        <div className="absolute inset-0 -z-10 opacity-30 bg-aurora" />
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs uppercase tracking-widest">
          <Calendar className="h-3 w-3" /> Today
        </div>
        <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">{today}</h2>
        <Link
          to="/simulate"
          search={{ q: today }}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-aurora px-5 py-2.5 text-sm font-semibold text-white glow"
        >
          Simulate this <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>

      <section>
        <h3 className="mb-4 font-display text-xl font-semibold">All challenges</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CHALLENGES.map((c, i) => (
            <motion.div
              key={c}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.02, 0.4) }}
            >
              <Link
                to="/simulate"
                search={{ q: c }}
                className="glass block p-4 text-sm transition-transform hover:-translate-y-1"
              >
                {c}
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
