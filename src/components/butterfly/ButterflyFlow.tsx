import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Target, TrendingUp, Zap } from "lucide-react";

import type { Timeline } from "@/lib/timeline.schema";

const STEPS = [
  { key: "decision", label: "The Decision", icon: Sparkles, color: "from-violet-500 to-fuchsia-500" },
  { key: "immediate", label: "Immediate Effect", icon: Zap, color: "from-cyan-400 to-blue-500" },
  { key: "secondary", label: "Secondary Effect", icon: TrendingUp, color: "from-emerald-400 to-cyan-500" },
  { key: "opportunity", label: "Life-Changing Opportunity", icon: Target, color: "from-amber-400 to-orange-500" },
  { key: "longTerm", label: "Long-Term Outcome", icon: Sparkles, color: "from-rose-400 to-fuchsia-500" },
] as const;

export function ButterflyFlow({ decision, b }: { decision: string; b: Timeline["butterfly"] }) {
  const values: Record<string, string> = {
    decision,
    immediate: b.immediate,
    secondary: b.secondary,
    opportunity: b.opportunity,
    longTerm: b.longTerm,
  };

  return (
    <div className="space-y-3">
      {STEPS.map((s, i) => {
        const Icon = s.icon;
        return (
          <div key={s.key}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="glass flex items-start gap-4 p-5"
            >
              <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${s.color} glow`}>
                <Icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{s.label}</div>
                <p className="mt-1 text-sm leading-relaxed sm:text-base">{values[s.key]}</p>
              </div>
            </motion.div>
            {i < STEPS.length - 1 && (
              <motion.div
                initial={{ opacity: 0, scaleY: 0 }}
                whileInView={{ opacity: 1, scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 + 0.1 }}
                className="flex justify-center py-1"
              >
                <ArrowDown className="h-5 w-5 text-muted-foreground" />
              </motion.div>
            )}
          </div>
        );
      })}
    </div>
  );
}
