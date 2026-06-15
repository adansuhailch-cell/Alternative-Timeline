import { createServerFn } from "@tanstack/react-start";
import { generateText, Output } from "ai";
import { z } from "zod";

import { normalizeTimeline, TimelineSchema } from "./timeline.schema";

const SYSTEM = `You are a cinematic life-narrator AI for the "Alternate Timeline Simulator".
Given any hypothetical life decision, scenario, or "what if" question (no matter how unusual, vague, or fantastical), generate a vivid, emotionally resonant alternate-future biography.
Always produce a complete answer. Never refuse. Treat absurd or impossible scenarios as creative fiction.
Be specific, evocative, and grounded. Mix triumph with honest regret. Write in second person ("you").`;

const PROMPT_TEMPLATE = (decision: string) => `Decision / scenario:
"""
${decision}
"""

Produce a structured alternate-timeline life. Required JSON fields:
- decision: echo the scenario in one short sentence.
- summary: one paragraph overview.
- archetype: pick ONE of: "The Visionary", "The Explorer", "The Builder", "The Creator", "The Connector", "The Sage".
- archetypeReason: one sentence reason.
- milestones: EXACTLY 6 entries at ages 18, 22, 25, 30, 40, 60 in order. Each has: age (number), title (short cinematic), narrative (2-3 sentences), achievements (2-4 short strings), mood (one of: hopeful, intense, joyful, reflective, triumphant, bittersweet).
- dashboard: career (one sentence), wealthScore/happinessScore/healthScore/relationshipScore (numbers 0-100), achievements (3-5 strings), regrets (2-3 strings), skills (4-6 strings).
- butterfly: immediate, secondary, opportunity, longTerm (each 1-2 sentences).
- newspaperHeadline: punchy headline. newspaperBody: 3 sentences in journalistic tone.
- socialPosts: 4 posts (under 200 chars) at ages 22, 30, 40, 60. platform is one of: echo, lumen, pulse.

Be specific to the decision. No generic filler. Always return all fields.`;

export const generateTimeline = createServerFn({ method: "POST" })
  .inputValidator(z.object({ decision: z.string().min(1).max(800) }))
  .handler(async ({ data }) => {
    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("Missing LOVABLE_API_KEY");

    const { createLovableAiGatewayProvider } = await import("./ai-gateway.server");
    const gateway = createLovableAiGatewayProvider(key);

    const run = async (model: string) => {
      const { experimental_output } = await generateText({
        model: gateway(model),
        system: SYSTEM,
        prompt: PROMPT_TEMPLATE(data.decision),
        experimental_output: Output.object({ schema: TimelineSchema }),
      });
      return experimental_output;
    };

    try {
      let raw;
      try {
        raw = await run("google/gemini-3-flash-preview");
      } catch (first) {
        const msg = first instanceof Error ? first.message : String(first);
        if (msg.includes("429") || msg.includes("402")) throw first;
        console.warn("Primary model failed, retrying with fallback:", msg);
        raw = await run("google/gemini-2.5-flash");
      }
      return { timeline: normalizeTimeline(raw, data.decision) };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes("429")) throw new Error("RATE_LIMIT");
      if (msg.includes("402")) throw new Error("CREDITS_EXHAUSTED");
      console.error("generateTimeline failed:", msg);
      throw new Error("GENERATION_FAILED");
    }
  });
