# AGENTRON — 24-Hour AI Hackathon Website

Futuristic AI command-center experience for **AGENTRON**, presented by the **Department of Computer Science and Engineering (Artificial Intelligence)**, **Vignan's Institute of Information Technology**.

> **"FOUR AGENTS. ONE MISSION. INFINITE POSSIBILITIES."**

## Tech Stack

- **React 18 + Vite + TypeScript**
- **GSAP** (5-scene cinematic intro, 4 character entrance timelines, diagonal green energy reveal)
- **Framer Motion** (UI transitions & interactive HUD panels)
- **Three.js / React Three Fiber** (3D Holographic Earth & 3D Animated Trophy)
- **HTML5 Canvas** (Interactive starfield particle network & green fracture sparks)
- **Web Audio API** (Procedural sci-fi sound synthesizer, muted by default)
- **Lucide React**

## Easy Configuration

All event dates, coordinator contacts, social placeholders, tracks, and schedule milestones are centralized:

- **Event Date, Year, Contacts & Registration API Endpoint**: `src/data/eventConfig.ts`
  - Update `eventStartIso` (e.g. `'2026-12-29T09:00:00+05:30'`) and `eventDateDisplay`.
  - Set `registrationEndpoint` to your backend POST URL when ready (defaults to `null` for validated frontend confirmation preview).
- **Hackathon Tracks**: `src/data/tracks.ts`
- **Schedule Milestones**: `src/data/schedule.ts`

## Team dashboard and admin app

The team lead dashboard (`/login`, `/team`) and the organiser app in [`admin/`](admin/) share one Firebase project on the free Spark plan.

- Setup: [docs/FIREBASE_SETUP.md](docs/FIREBASE_SETUP.md)
- Admin app, data model and local emulators: [admin/README.md](admin/README.md)
- Admin commands from the repo root: `npm run admin:dev`, `npm run admin:build`, `npm run admin:test-rules`

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
