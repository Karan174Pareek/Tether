# AI Process — Tether (`3AM Iron Club`)

> **Epistemic note:** All behavioral claims and market comparisons below are **untested assumptions**—no user interviews, surveys, or external statistics were run for this project.
> **Timeline honesty note:** This document covers two real rounds: (1) the initial **Phase 1 debate** before the first prototype (*3AM Chai Walkers* — general beginner fitness), and (2) the **gym-beginner pivot debate**, which happened **after** the first prototype was already built and pushed, before the final refinement pass.

---

## Round 1 — Initial Concept Debate (Before First Prototype)

### Ideas evaluated
1. **Tether (chosen):** Zero-guilt co-op fitness for a pod of 3 friends. Shared energy ring in `%` of personal effort (never raw calories), Pass the Baton rescue tokens, Mercy Mode, low-friction check-ins.
2. **Fitness Bingo (rejected as standalone game):** Shared 3×3 weekly bingo card. Fun for week 1, risks staleness and exposing lagging friends. Borrowed only a lightweight Week 2 challenge tag on Day 7.
3. **PocketCoach (rejected as primary product):** Solo-first daily 5-min habit app. Safer if friends flake, but loses the co-op moat vs. YouTube + a notes app.

### Key Phase 1 takeaways
- **Researcher:** Beginners quit from choice paralysis, fear of being watched, rigid plans, calorie logging fatigue, and slow visible progress.
- **Product Lead:** Prioritize only mechanics that fail in a WhatsApp group chat (normalized `%` effort ring, finite rescue tokens, Mercy Mode, Day-2 blur + Day-7 recap).
- **Marketer:** 3-person pod = built-in 1→3 invite loop; Rescue Card and Story Recap need playful drama, not preachy wellness copy.
- **Critic:** Flagged 3-friend flake risk, Pass the Baton resentment risk, blurred-snap annoyance risk, and honest labeling of simulated friends & rule-based logic.

---

## Round 2 — Gym-Beginner Pivot Debate (Happened *After* First Prototype)

After building the initial *3AM Chai Walkers* MVP, Karan pivoted Tether specifically to **nervous gym beginners** (*"Never walk into the gym alone."*, pod **3AM Iron Club**), replacing quick check-ins with a guided 3–4 exercise workout, bonus-set Baton rescue, and 5-min treadmill/stretch Mercy Mode.

We audited the existing code first, shipped the in-place pivot, and then ran a short 4-agent debate before finalizing this document:

- **Researcher:** Narrowing to nervous gym beginners is sharper than general fitness—walking onto a gym floor and not knowing what machines do is a concrete, high-anxiety Day 1 blocker.
- **Product Lead:** The guided workout (3–4 moves, simple steps, common mistake, easier option, set ticks, rest timer) is the real core upgrade. **Proposed rejecting** weight/kg logging, PR charts, and muscle diagrams so beginners aren't hit with intimidating numbers.
- **Marketer:** *3AM Iron Club* + *"Never walk into the gym alone."* gives stronger Gen Z club identity, and the **"Easier option"** + **"1 bonus set Clutch Saver"** are both shareable moments.
- **Critic:** Flagged three concrete risks:
  1. Reading 4+ text steps inside a crowded gym creates phone-in-hand friction (real GIFs/videos are out of scope for MVP).
  2. Occupied machines can freeze beginners if the *"Easier option"* still requires a bench or cable.
  3. Repeat rescues can wear out one friend even with a 2-token weekly cap.

---

## Karan's Final Decisions (Applied to Code)

1. **Rejected idea — Weight tracking, PR charts, and muscle diagrams:** Explicitly **rejected** and excluded from the UI. Nervous beginners should not have another number to compare.
2. **Removed `"Tick all sets"` from the main workout flow:** Beginners only see normal per-set checkboxes during their workout. The shortcut exists **only inside the Demo Panel**, clearly labelled `Demo shortcut: Tick all workout sets`.
3. **Pass the Baton rotation guardrail:** Kept the **2 rescue tokens/week** cap and added a hard rule (both UI-disabled and enforced in `passTheBaton()`): **the same friend cannot be asked to rescue twice in a row** (`lastRescuerId`).
4. **Machine- & bench-free `"Easier option"` for every exercise:** Audited all 12 exercises in `src/data/plans.js` so every single `"Easier option"` works on open floor, mat, or clear wall without needing the same machine, cable, treadmill, or bench.
5. **Short exercise steps:** Capped every exercise at **maximum 3 one-line steps** so instructions stay scannable on a gym floor. GIFs/videos are explicitly documented under **Limitations** in [idea.md](idea.md).

---

## Honest Notes on What Was Not Changed / Not Tested
- **AI labeling:** All 7-day gym plans remain transparent deterministic rules (`src/data/plans.js`)—never described as "AI-generated."
- **Simulated data:** Priya and Aarav, plus the 3-sec gym snap camera, remain client-side simulations with `localStorage` persistence (`v1 → v2` migration implemented).
- **Visual browser QA:** Chrome remote debugging was unavailable in this environment, so live Chrome screenshots and console checks were deferred for manual verification before pushing.

---

## Round 3 — Real Backend (`real-backend` Branch)

After committing the gym-pivot changes on `main` (`f7e8818`), we branched `real-backend` and added a 100% free-tier Supabase backend (Auth, Postgres, Realtime, Private Storage) while isolating the old local demo behind **`Try demo (sample data)`** on the login screen.

### Scope & Cost Decisions
- **1 pod per user**, max 3 members enforced in Postgres (`pg_advisory_xact_lock` trigger).
- **No paid services / no custom SMTP:** "Confirm email" turned OFF; email password reset removed and listed under limitations (in-app password change while signed in is included).
- **No avatar uploads:** initials badges only.
- **Snap compression:** client-side canvas JPEG compression targeting `<= 200 KB` before private bucket upload (`pod-snaps`, 1-hour signed URLs, Day-2 blurred snaps withhold signed URLs until check-in).
- **Server-enforced Pass the Baton:** request → accept/decline → bonus set completion (`token` spent only on accept; ring moves only on `complete_baton_bonus_set`; 2-token weekly cap + no same friend twice in a row enforced via Postgres RPCs).
- **Honesty:** Live 3-account Supabase verification (invite, join, check-in, Baton accept/decline, outsider RLS block) has **not** yet been run because Karan will create the free Supabase project and add `.env` locally first.

---

## Round 4 — New Features (`new-features` Branch)

Branched from `real-backend` with the `GRANT` fix committed first (`3d825f6`), then built, tested, and committed **one feature at a time**:
1. **My Progress screen** (`ad4dd50`): real sessions, sets, and Week 1 vs current week comparison (zero weights/calories).
2. **"Machine busy?" swap** (`a266e54`): distinct-equipment beginner swap on every exercise, persisting `exercises_done` (`standard` / `easier` / `busy-swap`).
3. **Cheer / nudge** (`11b266a`): preset friendly messages delivered live via Realtime (`pod_nudges`), server-enforced max 1 per friend per day.
4. **AI Exercise Coach** (`/api/coach`): Vercel serverless function using Gemini free tier with server-only `GEMINI_API_KEY` & `GEMINI_MODEL` (never `VITE_`), Supabase JWT check, 10/day atomic Postgres quota (`consume_coach_quota`), privacy-minimized payload (`question` + `exerciseName` only), deterministic pain/injury/diet safety redirects, and explicit **`AI-generated`** badge.
