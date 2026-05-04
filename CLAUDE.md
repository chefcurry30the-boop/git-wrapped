# Git Wrapped — Developer Guide

## Project Overview
A seasonal, shareable "Git Wrapped" experience — like Spotify Wrapped for GitHub. Users sign in with GitHub OAuth, we pull their year in code stats, and generate an animated, shareable card.

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (card animations)
- NextAuth.js (GitHub OAuth)
- GitHub GraphQL API v4
- Upstash Redis (caching)
- Satori + @resvg/resvg-js (OG images)

## Key Directories
- `app/` — Next.js App Router pages and API routes
- `components/` — React components (WrappedCard, etc.)
- `lib/` — Utility modules (GitHub client, stat aggregation)
- `public/` — Static assets

## Environment Variables
```
GITHUB_ID=
GITHUB_SECRET=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

## Development Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — Run ESLint

## Data Flow
1. User signs in via GitHub OAuth (NextAuth)
2. `app/api/wrapped/route.ts` fetches stats from GitHub GraphQL API
3. Stats are aggregated in `lib/stats.ts` (personality archetype, streak calc, etc.)
4. Results cached in Upstash Redis (TTL: 1 hour)
5. Animated card rendered client-side via `components/WrappedCard.tsx`
6. OG image generated server-side on demand via `app/api/og/route.tsx`

## GitHub API Rate Limits
- Aggressive caching is critical — every request hits the cache first
- Paginate GraphQL queries for large repo histories
- Cap analysis to the current calendar year to limit data volume

## Seasonal Constraints
- Hard deadline: November–December launch window
- MVP-first: ship core card fast, iterate on premium features later
- Performance matters: social sharing happens in bursts

## Personality Archetypes
Archetypes are computed in `lib/stats.ts` based on:
- Time-of-day patterns (e.g., late-night commits → "Midnight Debugger")
- Language diversity (e.g., many languages → "Polyglot Pioneer")
- Commit frequency patterns (e.g., weekend warrior, streak master)
- PR/review ratio (e.g., heavy reviewer → "Code Guardian")

## OG Image Generation
- Uses `satori` to render a React component to SVG
- `@resvg/resvg-js` converts SVG to PNG
- Generated on-demand at `app/api/og/route.tsx`
- Caches generated images by user + year to avoid re-rendering

## gstack
Use the `/browse` skill from gstack for all web browsing. Never use `mcp__claude-in-chrome__*` tools.

Available gstack skills:
`/office-hours`, `/plan-ceo-review`, `/plan-eng-review`, `/plan-design-review`, `/design-consultation`, `/design-shotgun`, `/design-html`, `/review`, `/ship`, `/land-and-deploy`, `/canary`, `/benchmark`, `/browse`, `/connect-chrome`, `/qa`, `/qa-only`, `/design-review`, `/setup-browser-cookies`, `/setup-deploy`, `/setup-gbrain`, `/retro`, `/investigate`, `/document-release`, `/codex`, `/cso`, `/autoplan`, `/plan-devex-review`, `/devex-review`, `/careful`, `/freeze`, `/guard`, `/unfreeze`, `/gstack-upgrade`, `/learn`
