# Neon Chemistry — React + Vite + Supabase

Production-ready React source for the Hóa 11 neon lessons app.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Environment

`.env` is included with the Lovable Cloud (Supabase) project URL + publishable
key. To use your own backend, edit `.env` (see `.env.example`).

## Features

- Live `select` from the `dulieuhoahoc` table (`id, title, content, sort_order`)
- Auto-update via Supabase Realtime + tab visibility refresh
- Click a card → neon-styled modal renders the full HTML `content` via
  `dangerouslySetInnerHTML`
- Pure Cyberpunk / Neon styling in `src/styles.css`

## Structure

```
public/
src/
  components/
    LessonCard.tsx
    LessonModal.tsx
  lib/
    supabase.ts
  App.tsx
  main.tsx
  styles.css
index.html
package.json
vite.config.ts
tsconfig.json
```

## Build

```bash
npm run build
npm run preview
```
