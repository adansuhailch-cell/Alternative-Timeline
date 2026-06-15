import { motion } from "framer-motion";
import { Compass, Hammer, Network, Palette, Scroll, Sparkles } from "lucide-react";

const ICONS: Record<string, typeof Sparkles> = {
  "The Visionary": Sparkles,
  "The Explorer": Compass,
  "The Builder": Hammer,
  "The Creator": Palette,
  "The Connector": Network,
  "The Sage": Scroll,
};

export function ArchetypeBadge({ archetype, reason }: { archetype: string; reason: string }) {
  const Icon = ICONS[archetype] ?? Sparkles;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="glass-strong relative overflow-hidden p-6 sm:p-8"
    >
      <div className="absolute inset-0 -z-10 opacity-30 bg-aurora" />
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-aurora glow">
          <Icon className="h-8 w-8 text-white" />
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Future Self Archetype</div>
          <h3 className="font-display text-3xl font-semibold sm:text-4xl">
            <span className="text-gradient">{archetype}</span>
          </h3>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">{reason}</p>
        </div>
      </div>
    </motion.div>
  );
}
