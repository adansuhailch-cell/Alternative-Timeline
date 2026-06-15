import { z } from "zod";

export const MILESTONE_AGES = [18, 22, 25, 30, 40, 60] as const;

export const ARCHETYPES = [
  "The Visionary",
  "The Explorer",
  "The Builder",
  "The Creator",
  "The Connector",
  "The Sage",
] as const;

// Permissive schema for AI structured output (Gemini constrained decoding
// rejects schemas with numeric bounds, .length, format/pattern, or large
// enum sets). We validate/coerce in code after generation.
export const TimelineSchema = z.object({
  decision: z.string(),
  summary: z.string(),
  archetype: z.string(),
  archetypeReason: z.string(),
  milestones: z.array(
    z.object({
      age: z.number(),
      title: z.string(),
      narrative: z.string(),
      achievements: z.array(z.string()),
      mood: z.string(),
    }),
  ),
  dashboard: z.object({
    career: z.string(),
    wealthScore: z.number(),
    happinessScore: z.number(),
    healthScore: z.number(),
    relationshipScore: z.number(),
    achievements: z.array(z.string()),
    regrets: z.array(z.string()),
    skills: z.array(z.string()),
  }),
  butterfly: z.object({
    immediate: z.string(),
    secondary: z.string(),
    opportunity: z.string(),
    longTerm: z.string(),
  }),
  newspaperHeadline: z.string(),
  newspaperBody: z.string(),
  socialPosts: z.array(
    z.object({
      age: z.number(),
      platform: z.string(),
      content: z.string(),
    }),
  ),
});

export type Timeline = {
  decision: string;
  summary: string;
  archetype: string;
  archetypeReason: string;
  milestones: Array<{
    age: number;
    title: string;
    narrative: string;
    achievements: string[];
    mood: "hopeful" | "intense" | "joyful" | "reflective" | "triumphant" | "bittersweet";
  }>;
  dashboard: {
    career: string;
    wealthScore: number;
    happinessScore: number;
    healthScore: number;
    relationshipScore: number;
    achievements: string[];
    regrets: string[];
    skills: string[];
  };
  butterfly: {
    immediate: string;
    secondary: string;
    opportunity: string;
    longTerm: string;
  };
  newspaperHeadline: string;
  newspaperBody: string;
  socialPosts: Array<{
    age: number;
    platform: "echo" | "lumen" | "pulse";
    content: string;
  }>;
};

export type Archetype = (typeof ARCHETYPES)[number];

const MOODS = ["hopeful", "intense", "joyful", "reflective", "triumphant", "bittersweet"] as const;
const PLATFORMS = ["echo", "lumen", "pulse"] as const;

function clamp(n: unknown, fallback = 50): number {
  const v = typeof n === "number" && Number.isFinite(n) ? n : fallback;
  return Math.max(0, Math.min(100, Math.round(v)));
}

function pickMood(m: unknown): Timeline["milestones"][number]["mood"] {
  const s = String(m ?? "").toLowerCase();
  const found = MOODS.find((x) => s.includes(x));
  return (found ?? "reflective") as Timeline["milestones"][number]["mood"];
}

function pickPlatform(p: unknown): Timeline["socialPosts"][number]["platform"] {
  const s = String(p ?? "").toLowerCase();
  const found = PLATFORMS.find((x) => s.includes(x));
  return (found ?? "echo") as Timeline["socialPosts"][number]["platform"];
}

function pickArchetype(a: unknown): string {
  const s = String(a ?? "");
  const found = ARCHETYPES.find((x) => s.toLowerCase().includes(x.toLowerCase().replace("the ", "")));
  return found ?? "The Explorer";
}

/** Normalize loosely-typed AI output into a strict Timeline. */
export function normalizeTimeline(raw: z.infer<typeof TimelineSchema>, decision: string): Timeline {
  const milestones = (raw.milestones ?? []).slice(0, 6).map((m, i) => ({
    age: typeof m.age === "number" ? m.age : MILESTONE_AGES[i] ?? 30,
    title: m.title || "Untitled chapter",
    narrative: m.narrative || "",
    achievements: Array.isArray(m.achievements) ? m.achievements.filter(Boolean) : [],
    mood: pickMood(m.mood),
  }));
  // Ensure we have 6 milestones — pad if model returned fewer
  while (milestones.length < 6) {
    const i = milestones.length;
    milestones.push({
      age: MILESTONE_AGES[i],
      title: "A quieter chapter",
      narrative: "Years pass with steady, unremarkable rhythm.",
      achievements: [],
      mood: "reflective",
    });
  }

  return {
    decision,
    summary: raw.summary || "An alternate life unfolds.",
    archetype: pickArchetype(raw.archetype),
    archetypeReason: raw.archetypeReason || "",
    milestones,
    dashboard: {
      career: raw.dashboard?.career || "An unconventional path",
      wealthScore: clamp(raw.dashboard?.wealthScore),
      happinessScore: clamp(raw.dashboard?.happinessScore),
      healthScore: clamp(raw.dashboard?.healthScore),
      relationshipScore: clamp(raw.dashboard?.relationshipScore),
      achievements: Array.isArray(raw.dashboard?.achievements) ? raw.dashboard.achievements.filter(Boolean) : [],
      regrets: Array.isArray(raw.dashboard?.regrets) ? raw.dashboard.regrets.filter(Boolean) : [],
      skills: Array.isArray(raw.dashboard?.skills) ? raw.dashboard.skills.filter(Boolean) : [],
    },
    butterfly: {
      immediate: raw.butterfly?.immediate || "",
      secondary: raw.butterfly?.secondary || "",
      opportunity: raw.butterfly?.opportunity || "",
      longTerm: raw.butterfly?.longTerm || "",
    },
    newspaperHeadline: raw.newspaperHeadline || "A Life Reimagined",
    newspaperBody: raw.newspaperBody || "",
    socialPosts: (raw.socialPosts ?? []).slice(0, 6).map((p) => ({
      age: typeof p.age === "number" ? p.age : 30,
      platform: pickPlatform(p.platform),
      content: p.content || "",
    })),
  };
}
