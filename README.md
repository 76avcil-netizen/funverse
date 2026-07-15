# FunVerse 🌀

> One more click... A beautiful interactive entertainment platform full of small enjoyable experiences.

FunVerse is a modern, dark-first, glassmorphism web app built to make visitors smile, relax, and spend enjoyable time. It ships with a growing library of **independently-built "fun modules"**, a randomness-powered **Surprise** button, achievements, a leaderboard, and an AI-ready content layer.

## Tech Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** (custom `@utility` glassmorphism design system)
- **Framer Motion** (animations, micro-interactions)
- **Three.js** via `@react-three/fiber` + `drei` (3D Particle Playground)
- **Zustand** (guest profile, stats, settings — persisted to localStorage)
- **TanStack Query** (data fetching)
- **SQLite** (`node:sqlite`, built-in, zero deps) with a Postgres-ready adapter

## Getting Started

```bash
cd funverse
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

## Project Structure

```
app/
  page.tsx                 # Home: hero, daily counter, featured/trending/all modules
  modules/[slug]/page.tsx  # Dynamic module renderer (SSG via generateStaticParams)
  leaderboard/page.tsx     # Global leaderboard
  profile/page.tsx         # Guest profile, stats, achievements, settings
  egg/duck · egg/banana     # Hidden easter-egg pages
  api/leaderboard/route.ts  # GET/POST with rate-limit + validation
components/                # NavBar, ModuleCard, SurpriseButton, DailyCounter, etc.
modules/                   # Each fun module is a self-contained component
hooks/                     # useKonami (easter egg), useSound (UI sounds)
lib/
  modules.ts               # MODULE REGISTRY — add a module here in 1 line
  achievements.ts          # Achievement definitions + unlock logic
  db.ts                    # SQLite wrapper (swap to Postgres via DATABASE_URL)
services/ai.ts             # Provider-agnostic AI layer (OpenAI/Gemini/Claude/local)
store/useFunStore.ts       # Zustand store (guest, stats, settings)
types/module.ts            # Shared types
utils/helpers.ts           # Pure helpers (random, pick, shuffle, ...)
```

## Adding a New Module

1. Create `modules/MyCoolThing.tsx` exporting a default React component.
2. Add one entry to `MODULES` in `lib/modules.ts`:

```ts
{
  slug: "my-cool-thing",
  title: "My Cool Thing",
  description: "Does something fun",
  icon: "🌟",
  category: "games",
  accent: "from-purple-500/30 to-fuchsia-500/10",
  Component: MyCoolThing,
}
```

That's it — it appears on the home page, gets its own `/modules/my-cool-thing` route, and is pickable by the Surprise button.

## AI Features

`services/ai.ts` exposes `getAIService().generate(task)`. It auto-selects a provider when an API key is present in the environment, otherwise falls back to safe local canned content:

- `OPENAI_API_KEY` → OpenAI
- `CLAUDE_API_KEY` → Anthropic Claude
- `GEMINI_API_KEY` → Google Gemini

Copy `.env.example` to `.env.local` and fill keys to enable live AI modules.

## Easter Eggs

- **Konami Code** (↑↑↓↓←→←→ B A) → flying duck page
- Hidden `/egg/banana` page
- **Surprise button**: ~1% Rick Roll, ~3% hidden page

## Accessibility & Performance

- Dark-mode first, responsive, `prefers-reduced-motion` respected
- Code-split modules, SSG for static module routes, lazy 3D canvas
- Secure headers-friendly, input validation + rate limiting on the API

## Deploy

Zero-config on **Vercel**: import the repo, set env vars (optional AI keys), and deploy. For Postgres in production, set `DATABASE_URL` and swap the adapter in `lib/db.ts`.

---

Built with the Vercel staff-engineer mindset: clean architecture, reusable components, no placeholders.
