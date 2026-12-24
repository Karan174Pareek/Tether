# Tether — 3AM Iron Club

> **Never walk into the gym alone.**
> A guided, zero-guilt co-op gym app for a pod of 3 beginners.

Updated in place from the original Tether MVP—keeping the UI UX Pro Max design system (`#0A0D0B`, `#131814`, `#A3FF12`, `#FF6B35`, Plus Jakarta Sans), shared 3-segment ring, `localStorage` persistence (with safe `v1 → v2` migration), PWA setup, and Vercel config.

---

## Honest Prototype Notes

- **Simulated friends:** `Priya` and `Aarav` in **3AM Iron Club** are simulated gym buddies.
- **Rule-based plans:** Onboarding generates 1 of 9 visibly different 7-day beginner gym plans using transparent deterministic rules (`src/data/plans.js`)—never labeled "AI-generated."
- **Simulated gym snap:** The 3-second snap camera is simulated client-side (local image upload works in-browser without leaving your device).
- **Safe `localStorage` migration:** Older `v1` saves (`couch`/`walker`, `boring`/`tiring`, `extraMinutes`, `chai` reactions, or malformed data) automatically migrate to schema `v2` without crashing.
- **No API keys, no medical claims, no weight/calorie comparisons.**

---

## Run Locally & Deploy

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

**Vercel:** Push to GitHub → import repo (preset: **Vite**, build: `npm run build`, output: `dist`). `vercel.json` handles SPA rewrites and PWA headers. No env vars needed.

---

## Demo Walkthrough

1. **Onboarding:** Choose *"How familiar is the gym?"* + *"What usually makes you quit?"* to preview 1 of 9 distinct 7-day gym plans.
2. **Invite your pod:** Share `IRON-3AM` / `?pod=IRON-3AM`, simulate friend join, and enter **3AM Iron Club**.
3. **Pod Home (`67%`):** Priya & Aarav at `100%` of their own plans (no weights/calories compared). Try one-tap reactions (`🔥 👏 🏋️ 💪`).
4. **Guided Workout Check-In:** 3–4 beginner moves with simple steps, common mistake cue, sets × reps, **Easier option** swap, tick per set, live **rest timer** (Pause / `+15s` / Skip), mood emoji, and optional gym snap → `100%` + confetti.
5. **Pass the Baton:** Spend 1 of 2 tokens so a friend covers **1 bonus set** and earns **Clutch Saver**.
6. **Demo Panel (`Demo` button):** Test `Simulate missed day` (**Mercy Mode**: 5-min stretch or easy treadmill walk), `Jump to Day 2 (blurred snaps)`, `Jump to Day 7` (**Recap** + Week 2 gym challenge + real `1080×1920` PNG export), and `Reset`.
