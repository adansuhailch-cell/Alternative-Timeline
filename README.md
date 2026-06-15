# Alternate Timeline Simulator
A premium, cinematic web application where users enter a major life decision and explore an immersive alternate future timeline. Built with **TanStack Start**, **React 19**, **Tailwind CSS v4**, and **Framer Motion**.
## Features
- **Timeline Generator** — AI-powered alternate life simulation from ages 18 → 60
- **Future Self Dashboard** — Radial score cards (Wealth, Happiness, Health, Relationships)
- **Butterfly Effect** — Cascading consequence visualization
- **Future Newspaper & Social Feed** — Templated future media content
- **Comparison Mode** — Side-by-side current vs alternate life
- **Community Gallery** — Curated example timelines
- **Daily What-If Challenges** — Rotating prompt challenges
- **Share Cards** — Downloadable PNG share cards
- **Ambient Sound Effects** — Subtle cosmic audio with mute control
## Tech Stack
- **Framework**: TanStack Start v1 (full-stack React 19 with SSR)
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Animation**: Framer Motion
- **Charts**: Recharts
- **AI**: Lovable AI Gateway (Gemini via `ai` SDK)
- **State**: TanStack Query
- **Build Tool**: Vite 7
## Prerequisites
- **Node.js 20+** or **Bun 1.2+**
- A **Lovable API Key** (for AI timeline generation)
## Local Development in VS Code
### 1. Clone & Open
```bash
git clone <your-repo-url>
cd alternate-timeline-simulator
code .
```
### 2. Install Dependencies
**Using Bun (recommended — faster, this project uses `bunfig.toml`):**
```bash
bun install
```
**Using npm (also works):**
```bash
npm install
```
### 3. Set Up Environment Variables
Create a `.env` file in the project root:
```bash
# Windows (PowerShell)
New-Item .env
# Mac/Linux
touch .env
```
Add your Lovable API key:
```env
LOVABLE_API_KEY=your_lovable_api_key_here
```
> **Get your key**: Go to your Lovable project → Settings → Secrets → `LOVABLE_API_KEY`
### 4. Start the Dev Server
```bash
# Bun
bun run dev
# Or npm
npm run dev
```
The app will open at **http://localhost:3000**
### 5. Build for Production
```bash
# Bun
bun run build
# Or npm
npm run build
```
### 6. Preview Production Build Locally
```bash
bun run preview
# or
npm run preview
```
---
## Available Scripts
| Command | Description |
|---------|-------------|
| `bun run dev` / `npm run dev` | Start development server (Vite dev) |
| `bun run build` / `npm run build` | Build for production |
| `bun run build:dev` / `npm run build:dev` | Build in development mode |
| `bun run preview` / `npm run preview` | Preview production build locally |
| `bun run lint` / `npm run lint` | Run ESLint |
| `bun run format` / `npm run format` | Format code with Prettier |
---
## Hosting: Vercel vs Netlify
### Recommended: **Vercel** ⭐
**Why Vercel is better for this project:**
- **TanStack Start is optimized for Vercel** — server functions, SSR, and edge middleware work out of the box
- **Zero-config deployment** — just connect your GitHub repo
- **Serverless Functions** — AI generation endpoints run perfectly as serverless functions
- **Fast cold starts** — great for AI API calls
- **Preview deployments** — every push gets a preview URL
**Deploy to Vercel:**
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → "Add New Project"
3. Import your GitHub repo
4. Set **Environment Variable**: `LOVABLE_API_KEY`
5. Deploy — done!
> **Framework Preset**: Vercel auto-detects Vite/TanStack Start. If not, select **Vite**.
### Alternative: **Netlify**
Netlify also works, but requires a bit more configuration for TanStack Start's server functions:
1. Add a `netlify.toml` (see below)
2. Set `LOVABLE_API_KEY` in Site Settings → Environment Variables
3. Deploy
```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```
### Comparison
| Feature | Vercel | Netlify |
|---------|--------|---------|
| TanStack Start support | Excellent (native) | Good (needs config) |
| Serverless/Edge functions | Built-in | Requires adapter |
| SSR | Zero config | Needs redirects |
| Preview URLs | Auto per PR | Auto per PR |
| Free tier limits | Generous | Generous |
| Speed | Very fast | Very fast |
### Verdict
> **Use Vercel** for the smoothest deployment experience with TanStack Start. Use Netlify if you're already invested in their ecosystem.
---
## Project Structure
```
src/
  routes/              # TanStack Start file-based routes
    __root.tsx         # App shell (fonts, nav, background)
    index.tsx          # Hero landing page
    simulate.tsx       # Timeline generator
    compare.tsx        # Side-by-side comparison
    gallery.tsx        # Community gallery
    challenges.tsx     # Daily what-if challenges
  components/          # Reusable components
    timeline/          # Timeline visualization
    dashboard/         # Future self dashboard
    butterfly/         # Butterfly effect flow
    newspaper/         # Future newspaper
    social/            # Future social feed
    share/             # Share card generator
    archetype/         # Archetype badge
    cosmic-background.tsx
    site-nav.tsx
  lib/                 # Utilities & server functions
    timeline.functions.ts   # AI generation server function
    timeline.schema.ts      # Zod schema for AI output
    ai-gateway.server.ts    # Lovable AI Gateway helper
    sound.ts               # Ambient SFX
  data/                # Static data
    gallery.ts         # Seeded community timelines
    challenges.ts      # Daily prompt challenges
    suggested-prompts.ts
  styles.css           # Design tokens, animations, fonts
```
## Environment Variables
| Variable | Required | Description |
|----------|----------|-------------|
| `LOVABLE_API_KEY` | **Yes** | Lovable AI Gateway API key for timeline generation |
## Troubleshooting
### "Missing LOVABLE_API_KEY" error
Make sure `.env` exists in the project root with `LOVABLE_API_KEY=...`
### 504 / Vite build errors
Clear the Vite cache and restart:
```bash
rm -rf node_modules/.vite
bun run dev
```
### "Failed to resolve import"
Check that all imported files exist. TanStack Start has strict resolution — every import must point to a real file.
### Audio not playing
Browsers block autoplay audio. Click the 🔇 button in the nav to unmute after interaction.
## License
MIT