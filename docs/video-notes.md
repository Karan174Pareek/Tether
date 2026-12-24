# Video Notes — Tether / 3AM Iron Club (2–3 min, bullets only)

- **Hook (0:00–0:20):**
  - Tagline: *"Never walk into the gym alone."*
  - Problem: gym beginners feel watched, don't know what to do on machines, hate weight/calorie comparisons, and quit after one missed day.

- **Pivot & Code Audit (0:20–0:45):**
  - Show we **updated the existing Tether app** rather than rebuilding—kept the UI UX Pro Max tokens, ring, bottom sheets, PWA, and added safe `v1 → v2` `localStorage` migration.
  - Mention the short 4-agent debate for the gym pivot and what was kept/rejected (see `docs/ai-process.md`).

- **Live Walkthrough (0:45–2:15):**
  - **Onboarding:** *"How familiar is the gym?"* + *"What usually makes you quit?"* → show 7-day rule-based gym plan changing live (explicitly not AI-generated).
  - **Invite your pod:** `3AM Iron Club` (`IRON-3AM`), copyable link, toggle simulated friend join.
  - **Pod Home (`67%`):** Priya & Aarav at `100%` of their *own* plans (no weights/calories compared), tap one-tap reactions (`🔥 👏 🏋️ 💪`).
  - **Guided Workout Check-In:** Expand exercise → show simple steps, **common mistake** callout, sets × reps, **Easier option** toggle, tick sets → working **rest timer** countdown → mood emoji + optional simulated/uploaded gym snap → ring hits **100%** with confetti.
  - **Pass the Baton:** Pick reason + friend, preview rescue card, send → 1 token spent, friend covers **1 bonus set**, gets **Clutch Saver**.
  - **Demo Panel:**
    - **Jump to Day 2:** Blurred friend snaps unlock on check-in (or Mercy Save).
    - **Simulate missed day:** **Mercy Mode** (`5-min stretch or easy treadmill walk`, zero guilt).
    - **Jump to Day 7:** **Recap** (`Days Hit`, `Clutch Saves`, `Top Saver`, `sets` progress), Week 2 co-op gym challenge, and **Share to Story** (`1080×1920` PNG export).

- **Honesty & Wrap (2:15–2:40):**
  - Explicitly note: simulated friends, simulated snap capture, rule-based plan, `localStorage` only, no API keys, PWA ready for Vercel.
  - Next step: test with 5 real 3-person beginner gym pods before building a backend.
