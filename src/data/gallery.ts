import type { Timeline } from "@/lib/timeline.schema";

type GalleryEntry = { id: string; author: string; timeline: Timeline };

export const GALLERY: GalleryEntry[] = [
  {
    id: "g1",
    author: "Ari",
    timeline: {
      decision: "What if I became a game developer at 19?",
      summary:
        "You chase the strange pull of pixels and physics, trading a comfortable degree for a bedroom studio. The road is messy, the wins are loud, the regrets are quieter than you expected.",
      archetype: "The Creator",
      archetypeReason: "You build worlds from nothing and invite millions to live in them.",
      milestones: [
        { age: 18, title: "The Pivot", narrative: "You drop the business track and enroll in a small game design program. Your parents take a month to call back.", achievements: ["First game jam entry", "Learn C# in 6 weeks"], mood: "hopeful" },
        { age: 22, title: "Bedroom Studio", narrative: "You ship a tiny puzzle game. It sells 412 copies. You frame the first dollar.", achievements: ["First commercial release", "Self-taught shader artist"], mood: "intense" },
        { age: 25, title: "Cult Hit", narrative: "Your second game finds a small obsessive audience. A streamer cries on camera at the ending.", achievements: ["100k downloads", "IGF nomination", "Quit the day job"], mood: "triumphant" },
        { age: 30, title: "The Studio", narrative: "Five people, one tiny office above a bakery, and a publishing deal you almost didn't sign.", achievements: ["Founded Northlight Studio", "Hired your first friend", "Shipped on console"], mood: "joyful" },
        { age: 40, title: "Cycles", narrative: "A flop teaches you what a hit never could. You rebuild leaner and braver.", achievements: ["Survived a failed launch", "Mentored 30 indies", "BAFTA nomination"], mood: "reflective" },
        { age: 60, title: "Legacy", narrative: "Kids who grew up on your games now make theirs. You teach one day a week and still ship.", achievements: ["Lifetime achievement award", "Open-sourced your engine"], mood: "bittersweet" },
      ],
      dashboard: {
        career: "Indie studio founder turned beloved mentor",
        wealthScore: 68, happinessScore: 84, healthScore: 62, relationshipScore: 76,
        achievements: ["Shipped 7 games", "Founded Northlight Studio", "BAFTA nominee", "Mentored 30+ indies"],
        regrets: ["The years you forgot to sleep", "A friendship that didn't survive the studio"],
        skills: ["Game design", "Shader art", "Production", "Public speaking", "Storytelling"],
      },
      butterfly: {
        immediate: "You stop pretending to want a finance internship and start staying up until 4am to learn Unity.",
        secondary: "Your first jam game gets you into an online community that becomes your real college.",
        opportunity: "A publisher DMs you about a prototype you almost deleted.",
        longTerm: "You become a quiet pillar of a creative scene that didn't exist when you started.",
      },
      newspaperHeadline: "Northlight Studio's Quiet Revolution Hits 10 Million Players",
      newspaperBody: "Founded above a bakery in 2032, Northlight has quietly redefined what a small studio can carry. Its founder, once a finance dropout, now teaches the next generation. \"We make games for the kid I was,\" they said this week.",
      socialPosts: [
        { age: 22, platform: "echo", content: "412 copies. Framed the first dollar. Onwards." },
        { age: 30, platform: "pulse", content: "We signed the deal. Five of us. One bakery. Let's go." },
        { age: 40, platform: "lumen", content: "Photo: the team after the launch nobody bought. We laughed anyway." },
        { age: 60, platform: "echo", content: "A student shipped their first game today. I cried in the hallway." },
      ],
    },
  },
  {
    id: "g2",
    author: "Mira",
    timeline: {
      decision: "What if I moved to Lisbon at 22?",
      summary: "You trade certainty for sunlight. The first year is lonely; the next twenty are luminous.",
      archetype: "The Explorer",
      archetypeReason: "You build a life by following light instead of plans.",
      milestones: [
        { age: 18, title: "Restless", narrative: "You feel the wrong size for your hometown.", achievements: ["Saved €4,200", "Learned basic Portuguese"], mood: "hopeful" },
        { age: 22, title: "Arrival", narrative: "You land with two suitcases and a sublet near Graça. The light is a different language.", achievements: ["First apartment", "First freelance client"], mood: "intense" },
        { age: 25, title: "Roots", narrative: "You stop translating in your head. You start dreaming in Portuguese.", achievements: ["Fluent", "Co-founded a coworking space"], mood: "joyful" },
        { age: 30, title: "The House", narrative: "A crumbling place in Alfama. You learn what a load-bearing wall is the hard way.", achievements: ["Bought a home", "Married Tomás"], mood: "triumphant" },
        { age: 40, title: "Anchor", narrative: "You run a small studio. Two kids speak three languages. Your mother visits twice a year.", achievements: ["Studio of 8", "Designed the Câmara identity"], mood: "reflective" },
        { age: 60, title: "Light", narrative: "The kids are elsewhere. The house is full of neighbors anyway.", achievements: ["Sold the studio", "Started teaching"], mood: "bittersweet" },
      ],
      dashboard: {
        career: "Independent brand designer turned studio principal",
        wealthScore: 64, happinessScore: 88, healthScore: 78, relationshipScore: 86,
        achievements: ["Bilingual life", "Owned home in Alfama", "Raised two kids", "Built a creative community"],
        regrets: ["Missing your father's last winter", "Not visiting home enough early on"],
        skills: ["Brand design", "Portuguese", "Hosting", "Renovation", "Cycling"],
      },
      butterfly: {
        immediate: "You quit a stable job that was slowly making you smaller.",
        secondary: "You meet Tomás at a printmaking class you almost skipped.",
        opportunity: "A chance project for the city becomes your reputation.",
        longTerm: "Your kids inherit a sense that the world is reachable.",
      },
      newspaperHeadline: "The Quiet Designer Who Helped Rebrand a City",
      newspaperBody: "Two decades after a one-way flight to Lisbon, the designer behind Câmara's quiet new identity reflects on small choices. \"I just kept saying yes to the smaller, scarier thing,\" they said.",
      socialPosts: [
        { age: 22, platform: "lumen", content: "Photo: my window. The light here is illegal." },
        { age: 30, platform: "echo", content: "We bought the house. The wall is, in fact, holding the building up." },
        { age: 40, platform: "pulse", content: "Câmara identity is live. Twelve years of saying yes to small things." },
        { age: 60, platform: "lumen", content: "Photo: kitchen full of strangers who became neighbors." },
      ],
    },
  },
  {
    id: "g3",
    author: "Sam",
    timeline: {
      decision: "What if I started exercising every single day at 25?",
      summary: "A small daily promise compounds into a different body, a different mind, and a quieter relationship with time.",
      archetype: "The Builder",
      archetypeReason: "You compound tiny daily promises into a sturdy life.",
      milestones: [
        { age: 18, title: "Sedentary", narrative: "You live mostly in your head and a chair.", achievements: ["High GPA"], mood: "reflective" },
        { age: 22, title: "Wake-up", narrative: "A check-up rattles you. You write down a promise on a sticky note.", achievements: ["First 5k walk"], mood: "hopeful" },
        { age: 25, title: "Streak", narrative: "365 days. The streak becomes the identity.", achievements: ["First half marathon", "Lost 18kg"], mood: "triumphant" },
        { age: 30, title: "Coach", narrative: "Strangers ask how you did it. You start writing back, then a newsletter, then a book.", achievements: ["Published a small book", "10k subscribers"], mood: "joyful" },
        { age: 40, title: "Plateau", narrative: "An injury teaches you the difference between discipline and stubbornness.", achievements: ["Pivoted to strength", "Healed properly"], mood: "intense" },
        { age: 60, title: "Lifelong", narrative: "You out-walk people half your age and never make it a thing.", achievements: ["35-year streak", "Coached your grandkids"], mood: "bittersweet" },
      ],
      dashboard: {
        career: "Engineer who became a quiet authority on daily practice",
        wealthScore: 72, happinessScore: 86, healthScore: 94, relationshipScore: 82,
        achievements: ["35-year movement streak", "Published one beloved book", "Coached hundreds"],
        regrets: ["The first 25 years of ignoring my body", "Pushing through that ankle injury"],
        skills: ["Discipline", "Writing", "Coaching", "Running", "Strength"],
      },
      butterfly: {
        immediate: "You buy cheap shoes and walk every day for a week.",
        secondary: "Walking becomes running. Running becomes identity.",
        opportunity: "Your tiny newsletter finds the right reader at the right time.",
        longTerm: "You age with energy instead of resignation.",
      },
      newspaperHeadline: "The 35-Year Streak: How One Sticky Note Reshaped a Life",
      newspaperBody: "It started with three words on a yellow square. Three and a half decades later, the engineer-turned-author has missed fewer than a dozen days of movement. \"The streak isn't the point,\" they insist. \"The promise is.\"",
      socialPosts: [
        { age: 25, platform: "echo", content: "Day 365. Still here. Still moving." },
        { age: 30, platform: "pulse", content: "The book is out. Hand-numbered the first 200 copies." },
        { age: 40, platform: "echo", content: "Took 4 months off to heal. Stubbornness is not discipline." },
        { age: 60, platform: "lumen", content: "Photo: grandkid's first 5k. They smoked me on the last hill." },
      ],
    },
  },
];
