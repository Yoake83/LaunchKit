# LaunchKit

A visual, spatial-canvas website builder. Phase 1 (landing page) + Phase 2
(tech stack + working editor) are both built.

## What's here

- **Landing page** (`/`) — nav, hero, spatial canvas mockup, features,
  templates, how-it-works, testimonials, pricing, FAQ, footer. "Start
  Building" now links to the real `/dashboard`.
- **`/dashboard`** — lists your projects (from `localStorage`), a Recharts
  bar chart of sections-per-project, create/open/delete.
- **`/editor/:projectId`** — the real spatial editor:
  - Infinite canvas: scroll to zoom, drag empty space to pan.
  - Toolbox → click a block (Hero, Text, Image, Button, Features) to add it.
  - Sections are drag-reorderable via `@dnd-kit` (grab the handle on the left).
  - Select a section for a glassmorphic contextual toolbar (duplicate/delete)
    and a floating, blurred inspector (title, subtitle, size, weight, align,
    text color, background) — all bound to real state, not mocked.
  - Desktop / tablet / mobile switcher resizes the artboard live.
  - Everything autosaves to `localStorage` through the Zustand store.
- **`/preview/:projectId`** — read-only render of the same project data,
  with the same device switcher.
- **`/templates`** — a real gallery of four starter projects (Folio /
  portfolio, Launch / product, Studio / agency, Field Notes / blog), each
  with hand-written section content. "Use template" forks it into a new
  project and drops you straight into the editor. There's also a
  "start from a blank canvas" option.
- **`/settings`** — still a placeholder (Phase 3, not built yet).

## Stack (Phase 2, as specified)

- React + TypeScript + Vite
- `react-router-dom` — routing
- `zustand` (+ `persist` middleware) — editor/project state, saved to
  `localStorage`
- `@dnd-kit/core` + `@dnd-kit/sortable` — drag-to-reorder sections
- `recharts` — the sections-per-project chart on the dashboard
- `framer-motion` — landing page reveal animations
- `lucide-react` — icons
- Plain CSS with a token system (`src/index.css`) — no Tailwind
- No Three.js — all spatial/glass effects are CSS (`backdrop-filter`,
  `transform`, shadows)

## Data model (`src/types.ts`)

```
Project { id, name, sections: Section[], createdAt, updatedAt }
Section { id, type, title, subtitle?, style: { fontSize, fontWeight, color, align, background } }
```

Everything lives in one Zustand store (`src/store/useProjectStore.ts`),
persisted under the `launchkit-projects` key in `localStorage`. Swapping
this for Supabase later means replacing the store's internals with
Supabase calls — the component layer (`Editor`, `Preview`, `Dashboard`)
doesn't need to change since it only talks to the store's actions.

## Run it

```bash
npm install
npm run dev
```

## Next

1. **Drag from toolbox onto the canvas** — right now adding a block is a
   click; a nice upgrade is making the toolbox items themselves draggable
   with `@dnd-kit`, dropped at a specific position instead of always
   appended to the end.
2. **More templates / template previews** — a "preview" step before
   forking, and a few more starting points (e.g. a pricing-page template,
   a waitlist template).
3. **Supabase swap** — once this needs to work across devices, replace the
   `persist` middleware's storage with a Supabase-backed sync (or a custom
   `PersistStorage` adapter) so `projects` load from and save to a real
   database instead of `localStorage`.
4. **Settings** — account/domain pages, once there's an account system to
   back them.
