import { motion } from "framer-motion";
import { Briefcase, Coins, Heart, HeartHandshake, Smile, Sparkles, ThumbsDown, Wrench } from "lucide-react";
import { PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer } from "recharts";

import type { Timeline } from "@/lib/timeline.schema";

function ScoreRing({ label, value, color, icon: Icon }: { label: string; value: number; color: string; icon: typeof Coins }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass relative overflow-hidden p-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
          <Icon className="h-3.5 w-3.5" />
          {label}
        </div>
        <div className="font-display text-2xl font-semibold">{value}</div>
      </div>
      <div className="h-24">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart innerRadius="70%" outerRadius="100%" data={[{ value }]} startAngle={90} endAngle={-270}>
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar dataKey="value" cornerRadius={20} fill={color} background={{ fill: "rgba(255,255,255,0.05)" }} />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

export function DashboardGrid({ d }: { d: Timeline["dashboard"] }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ScoreRing label="Wealth" value={d.wealthScore} color="oklch(0.75 0.18 60)" icon={Coins} />
        <ScoreRing label="Happiness" value={d.happinessScore} color="oklch(0.78 0.16 200)" icon={Smile} />
        <ScoreRing label="Health" value={d.healthScore} color="oklch(0.75 0.17 145)" icon={Heart} />
        <ScoreRing label="Relationships" value={d.relationshipScore} color="oklch(0.72 0.2 330)" icon={HeartHandshake} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="glass p-5 lg:col-span-1">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
            <Briefcase className="h-3.5 w-3.5" /> Career Path
          </div>
          <p className="mt-2 font-display text-lg leading-snug">{d.career}</p>
        </div>

        <div className="glass p-5 lg:col-span-2">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-accent" /> Major Achievements
          </div>
          <ul className="mt-3 space-y-2 text-sm">
            {d.achievements.map((a) => (
              <li key={a} className="flex gap-2"><span className="text-accent">◆</span>{a}</li>
            ))}
          </ul>
        </div>

        <div className="glass p-5">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
            <ThumbsDown className="h-3.5 w-3.5" /> Biggest Regrets
          </div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {d.regrets.map((r) => (
              <li key={r}>— {r}</li>
            ))}
          </ul>
        </div>

        <div className="glass p-5 lg:col-span-2">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
            <Wrench className="h-3.5 w-3.5" /> Skills Developed
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {d.skills.map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs"
              >
                {s}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
