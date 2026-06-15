import { Link, createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Compass, GitBranch, Newspaper, Share2, Sparkles, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";

const PHRASES = [
  "What if I became a game developer?",
  "What if I moved to Lisbon at 22?",
  "What if I started a company at 18?",
  "What if I learned to paint at 30?",
];

const FEATURES = [
  { icon: GitBranch, title: "Alternate Timelines", desc: "Generate a vivid life across ages 18 → 60 from a single decision." },
  { icon: TrendingUp, title: "Future Self Dashboard", desc: "Career, wealth, happiness, health, relationships — visualized." },
  { icon: Sparkles, title: "Butterfly Effect", desc: "See cascading consequences from decision to long-term outcome." },
  { icon: Compass, title: "Life Journey Map", desc: "Navigate your milestones along a glowing path." },
  { icon: Newspaper, title: "Future Newspaper", desc: "Read a 30-years-from-now article about who you became." },
  { icon: Share2, title: "Shareable Results", desc: "Beautiful share cards for the timeline that never was." },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alternate Timeline Simulator — Explore the Life You Could Have Lived" },
      { name: "description", content: "AI-generated alternate futures. Enter a life decision and watch your alternate timeline unfold." },
      { property: "og:title", content: "Alternate Timeline Simulator" },
      { property: "og:description", content: "Explore the life you could have lived." },
    ],
  }),
  component: Index,
});

function Index() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % PHRASES.length), 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="space-y-24">
      {/* Hero */}
      <section className="relative pt-12 sm:pt-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
                    className="mx-auto max-w-3xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            <span className="grid h-1.5 w-1.5 place-items-center rounded-full bg-aurora animate-pulse" /> Powered by AI · Cinematic, not predictive
          </div>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] sm:text-6xl md:text-7xl">
            Explore the life you<br />
            <span className="text-gradient">could have lived</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Enter a single life decision. Watch an alternate future unfold across ages 18 to 60 — milestones, scores, regrets, and one parallel newspaper headline.
          </p>

          {/* Live demo */}
          <div className="mx-auto mt-8 flex max-w-xl items-center gap-3 glass px-4 py-3 text-left">
            <Sparkles className="h-4 w-4 shrink-0 text-accent" />
            <div className="relative h-6 flex-1 overflow-hidden">
              <motion.div
                key={i}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 truncate text-sm"
              >
                {PHRASES[i]}
              </motion.div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/simulate" className="group inline-flex items-center gap-2 rounded-full bg-aurora px-5 py-3 text-sm font-semibold text-white glow transition-transform hover:scale-105">
              Generate your timeline <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/gallery" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold transition-colors hover:bg-white/10">
              Browse the gallery
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section>
        <div className="mb-10 text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">What's inside</div>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">A cinematic look at your other lives</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, idx) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: idx * 0.06 }}
                className="glass group relative overflow-hidden p-6 transition-transform hover:-translate-y-1"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-aurora glow">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="relative">
        <div className="glass-strong relative overflow-hidden p-10 text-center sm:p-16">
          <div className="absolute inset-0 -z-10 opacity-40 bg-aurora" />
          <h2 className="font-display text-3xl font-semibold sm:text-5xl">One decision. A whole other life.</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">It takes 20 seconds to generate. The reflection lasts longer.</p>
          <Link to="/simulate" className="mt-6 inline-flex items-center gap-2 rounded-full bg-aurora px-6 py-3 text-sm font-semibold text-white glow">
            Begin simulation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
