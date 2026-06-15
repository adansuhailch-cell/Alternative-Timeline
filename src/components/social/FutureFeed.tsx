import { motion } from "framer-motion";
import { Camera, Megaphone, Radio } from "lucide-react";

import type { Timeline } from "@/lib/timeline.schema";

const PLATFORMS = {
  echo: { name: "Echo", icon: Radio, color: "from-cyan-400 to-blue-500" },
  lumen: { name: "Lumen", icon: Camera, color: "from-fuchsia-500 to-rose-500" },
  pulse: { name: "Pulse", icon: Megaphone, color: "from-amber-400 to-orange-500" },
} as const;

export function FutureFeed({ posts }: { posts: Timeline["socialPosts"] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {posts.map((p, i) => {
        const meta = PLATFORMS[p.platform] ?? PLATFORMS.echo;
        const Icon = meta.icon;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass p-5"
          >
            <div className="flex items-center gap-3">
              <div className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${meta.color}`}>
                <Icon className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-semibold">@future_you</div>
                <div className="text-xs text-muted-foreground">{meta.name} · Age {p.age}</div>
              </div>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed">{p.content}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
