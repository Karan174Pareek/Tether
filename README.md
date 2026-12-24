# Tether

> **Nobody drifts alone.**
> A zero-guilt co-op fitness app for a pod of 3 friends just starting out.

Built with **React 19 + Vite + Tailwind CSS v4 + Motion (`motion/react`) + Lucide**, persisted in `localStorage`, and configured as a **PWA** ready for **Vercel**.

---

## Honest Prototype Notes

- **Simulated friends:** `Priya` and `Aarav` in pod **3AM Chai Walkers** are simulated client-side so you can test the complete co-op loop solo.
- **Rule-based plans:** Onboarding generates 1 of 9 visibly different 7-day plans using transparent deterministic rules (`src/data/plans.js`)—it is **not** labeled "AI-generated."
- **Simulated media:** The 3-second snap camera and 4-second voice note are simulated client-side (you can also upload real local images for snap and home-food check-ins; nothing leaves your browser).
- **No API keys or backend:** Zero secrets in client code. All state lives in browser `localStorage` under `tether_pod_state_v1`.
- **Assumptions labeled:** No fake user interviews, surveys, or statistics appear in any doc.

---

## Run Locally

```bash
npm install
npm run dev
```

Build and preview the production bundle (including service worker registration):

```bash
npm run build
npm run preview
```

---

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo in Vercel (framework preset: **Vite**).
3. Build command: `npm run build` · Output directory: `dist`.
4. `vercel.json` is pre-configured with SPA rewrites and proper headers for `/sw.js` and `/manifest.webmanifest`.

No environment variables are required.

---

## How to Demo (Full Walkthrough)

1. **Onboarding:** Pick *"Where are you starting from?"* + *"What usually makes you quit?"* and watch the live 7-day rule-based plan update.
2. **Invite:** Copy/share code `CHAI-3AM`, toggle the simulated friend-join states, and enter **3AM Chai Walkers**.
3. **Pod Home (`67%`):** Priya (`100%`, 12 min walk) and Aarav (`100%`, 30 min gym) are checked in; Karan is pending. Tap one-tap reactions (`🔥 👏 ☕ 💪`).
4. **Check-In:** Open **Check In** → take a simulated 3-sec snap (or upload a photo), pick a mood, record a simulated voice note, attach an optional home-food vibe card (zero calorie math) → ring hits **100%** with confetti.
5. **Pass the Baton:** Open **Pass Baton** (starts with `2` rescue tokens), pick a reason (`Exhausted` / `Exams` / `Busy`) and friend, preview the rescue card, and send → token spent, friend adds `+10 min` cover and earns **Clutch Saver**.
6. **Demo Panel (`Demo` button in top bar / desktop sidebar):**
   - **Jump to Day 2 (blurred snaps):** Shows friends' snaps blurred until you check in or take a Mercy Save.
   - **Simulate missed day:** Switches to **Mercy Mode**, shrinking today's target to **5 minutes** with an honest *Mercy Save* badge.
   - **Jump to Day 7:** Unlocks the **Recap** tab with Days Hit, Clutch Saves, Top Saver, Personal Progress (`5 min → 12 min`), Week 2 co-op challenge, and a working **Share to Story** button that renders and shares/downloads a real `1080×1920` PNG.
   - **Reset demo:** Clears `localStorage` and restarts at onboarding.

---

## Project Structure

```text
src/
  components/   # Modular UI views, bottom sheets, ring, confetti, phone frame
  data/         # Rule-based 7-day plan engine, seed pod data, Day 2/7 copy
  hooks/        # useTetherState (localStorage state + all transitions)
  utils/        # storyCanvas.js (native HTML5 Canvas 1080x1920 PNG export)
docs/
  idea.md       # Page 1 summary, target user, 4 brief questions, safety, limits
  ai-process.md # Phase 1 4-agent debate, trade-offs, and confirmed decisions
  growth.md     # Untested acquisition & 1->3 friend loop hypotheses
  video-notes.md# Bullet-point outline for a 2-3 minute demo video
public/
  manifest.webmanifest, sw.js, icon.svg, icon-192.png, icon-512.png
```
