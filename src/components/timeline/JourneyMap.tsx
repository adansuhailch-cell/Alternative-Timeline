import { motion } from "framer-motion";
import type { Timeline } from "@/lib/timeline.schema";

type Milestone = Timeline["milestones"][number];

export function JourneyMap({
  milestones,
  onJump,
}: {
  milestones: Milestone[];
  onJump: (age: number) => void;
}) {
  // Generate gentle wave coordinates across width
  const W = 800;
  const H = 180;
  const points = milestones.map((m, i) => {
    const x = 60 + (i * (W - 120)) / (milestones.length - 1);
    const y = H / 2 + Math.sin(i * 1.2) * 40;
    return { x, y, m };
  });
  const path = points
    .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `Q ${(points[i - 1].x + p.x) / 2} ${p.y - 30}, ${p.x} ${p.y}`))
    .join(" ");

  return (
    <div className="glass-strong p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Life Journey Map</div>
          <h3 className="font-display text-xl font-semibold">A path through your alternate years</h3>
        </div>
      </div>
      <div className="relative w-full overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[600px]" aria-hidden>
          <defs>
            <linearGradient id="jm-grad" x1="0" x2="1">
              <stop offset="0%" stopColor="var(--aurora-1)" />
              <stop offset="50%" stopColor="var(--aurora-2)" />
              <stop offset="100%" stopColor="var(--aurora-3)" />
            </linearGradient>
            <filter id="jm-glow">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <motion.path
            d={path}
            fill="none"
            stroke="url(#jm-grad)"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#jm-glow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          {points.map((p, i) => (
            <motion.g
              key={p.m.age}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.15, type: "spring", stiffness: 200 }}
              style={{ cursor: "pointer" }}
              onClick={() => onJump(p.m.age)}
            >
              <circle cx={p.x} cy={p.y} r="16" fill="var(--color-background)" stroke="url(#jm-grad)" strokeWidth="2" />
              <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="12" fill="currentColor" fontWeight="600">
                {p.m.age}
              </text>
              <text x={p.x} y={p.y + 36} textAnchor="middle" fontSize="10" fill="var(--color-muted-foreground)">
                {p.m.title.slice(0, 18)}
              </text>
            </motion.g>
          ))}
        </svg>
      </div>
    </div>
  );
}
