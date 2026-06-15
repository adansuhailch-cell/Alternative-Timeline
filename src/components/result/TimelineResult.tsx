import { motion } from "framer-motion";

import { ArchetypeBadge } from "@/components/archetype/ArchetypeBadge";
import { ButterflyFlow } from "@/components/butterfly/ButterflyFlow";
import { DashboardGrid } from "@/components/dashboard/DashboardGrid";
import { FutureNewspaper } from "@/components/newspaper/FutureNewspaper";
import { ShareCard } from "@/components/share/ShareCard";
import { FutureFeed } from "@/components/social/FutureFeed";
import { JourneyMap } from "@/components/timeline/JourneyMap";
import { TimelineTrack } from "@/components/timeline/TimelineTrack";
import { sfx } from "@/lib/sound";
import type { Timeline } from "@/lib/timeline.schema";

function Section({ id, title, kicker, children }: { id: string; title: string; kicker: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 space-y-4">
      <div>
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{kicker}</div>
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}

export function TimelineResult({ t }: { t: Timeline }) {
  const jump = (age: number) => {
    const el = document.getElementById(`milestone-${age}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    sfx.tick();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-12"
    >
      <header className="space-y-3">
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Decision</div>
        <h1 className="font-display text-3xl font-semibold leading-tight sm:text-5xl">
          <span className="text-gradient">{t.decision}</span>
        </h1>
        <p className="max-w-3xl text-base text-muted-foreground sm:text-lg">{t.summary}</p>
      </header>

      <ArchetypeBadge archetype={t.archetype} reason={t.archetypeReason} />

      <Section id="map" title="Life Journey Map" kicker="Navigate">
        <JourneyMap milestones={t.milestones} onJump={jump} />
      </Section>

      <Section id="timeline" title="The Timeline" kicker="Ages 18 → 60">
        <TimelineTrack milestones={t.milestones} />
      </Section>

      <Section id="dashboard" title="Future Self Dashboard" kicker="Who you became">
        <DashboardGrid d={t.dashboard} />
      </Section>

      <Section id="butterfly" title="Butterfly Effect" kicker="Cascading consequences">
        <ButterflyFlow decision={t.decision} b={t.butterfly} />
      </Section>

      <Section id="newspaper" title="Future Newspaper" kicker="30 years from now">
        <FutureNewspaper t={t} />
      </Section>

      <Section id="feed" title="Future Social Feed" kicker="Posts across the years">
        <FutureFeed posts={t.socialPosts} />
      </Section>

      <Section id="share" title="Share Your Alternate Timeline" kicker="Tell the world">
        <ShareCard t={t} />
      </Section>
    </motion.div>
  );
}
