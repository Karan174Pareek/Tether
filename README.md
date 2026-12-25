# Tether

> Never walk into the gym alone.

A co-op gym app for a pod of three friends, built for beginners who feel nervous, don't know what to do, and quit early.

**Live app:** [tether-livid.vercel.app](https://tether-livid.vercel.app/) · **Video:** [Tether_Explainer.mp4](tether-explainer/out/Tether_Explainer.mp4) (`1920×1080`, `3:04`) · **Author:** Karan Pareek

## Problem

Gym beginners often have no clear first step, feel watched, and lose motivation when progress is hard to see.

## Solution

Each person follows a beginner plan, and the pod fills one shared energy ring. When someone is busy, a friend can cover for them.

## Features

- Two-question onboarding with a rule-based 7-day plan (never called AI-generated)
- Pod invite by link or code (maximum 3 members, enforced in Postgres; one pod per user)
- Guided workout: max 3 one-line steps, common mistake, sets and reps, rest timer, and bench/machine-free easier option
- Shared ring based on each person's own plan, with no weight tracking, PR charts, muscle diagrams, or calorie comparison
- Pass the Baton: friend must accept or decline (token spent only on accept; ring updates after 1 bonus set; 2 tokens/week, no same friend twice in a row)
- Mercy Mode: a 5-minute stretch or easy treadmill walk after a missed day
- Weekly recap card (exportable PNG story card on Day 7)
- Sign up, sign in, change password while signed in, and live pod updates via Supabase Realtime
- Private gym snaps compressed client-side (≤ 200 KB JPEG) to a private Storage bucket, Day-2 blur until check-in
- My Progress screen (sessions, sets, Week 1 vs current week from real check-in rows)
- "Machine busy?" swap to different equipment, persisting which variation was actually performed
- Cheer / nudge presets in real time (max 1 per friend per day, enforced on the server)
- AI Exercise Coach (`/api/coach`) powered by the Gemini API free tier, capped at 10 questions/day per user, labelled `AI-generated`

A **`Try demo (sample data)`** button on the login screen opens the offline `localStorage` experience with simulated friends (`Priya`, `Aarav`) and the Demo Panel. Demo controls never appear inside signed-in accounts.

## How it works

1. Sign up and answer two questions.
2. Create a pod and invite two friends with a link or code (`?pod=IRON-XXXX`).
3. Finish your guided workout and watch the shared ring move live.
4. Busy day? Pass the Baton (or use 5-minute Mercy Mode after a missed day).
5. Track sessions and sets in My Progress, and open your weekly recap on Day 7.

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS, Motion (`motion`), Lucide |
| Backend | Supabase (Auth, Postgres, Realtime, Private Storage) |
| AI coach | Gemini API free tier through a Vercel serverless function (`/api/coach`) |
| Hosting | Vercel Hobby, installable as a PWA |
| Explainer video | Remotion v4, React, TypeScript, Playwright, FFmpeg (`tether-explainer/`) |

## Project structure

```text
src/
  components/       screens, bottom sheets, Demo and Real modes
  data/             rule-based plans and demo seed data
  hooks/            auth, live pod data, and local demo state
  lib/              Supabase client
  utils/            compression, invite links, progress stats, story PNG export
supabase/
  schema.sql        tables, RLS policies, RPCs, private bucket, Realtime
api/
  coach.js          Vercel serverless function for AI Exercise Coach
public/             manifest, icons, and service worker
docs/               idea, AI process, growth, video notes
tether-explainer/   Remotion project, real scene recordings, SRT, Tether_Explainer.mp4
```

## Run locally

You need Node.js and npm.

```bash
git clone https://github.com/Karan174Pareek/Tether.git
cd Tether
npm install
cp .env.example .env    # then fill in the values
npm run dev
```

| Variable | Used by |
| --- | --- |
| `VITE_SUPABASE_URL` | Browser |
| `VITE_SUPABASE_ANON_KEY` | Browser (protected by Row Level Security) |
| `GEMINI_API_KEY` | Server only (never prefix with `VITE_`) |
| `GEMINI_MODEL` | Server only (e.g. `gemini-flash-lite-latest`) |

Never commit `.env`, and never put a Supabase `service_role` key in this project.

To test `/api/coach` locally, use `vercel dev` so Vercel serverless routes run.

## Supabase setup

1. Create a free project at [supabase.com](https://supabase.com).
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the SQL Editor.
3. Turn **OFF** "Confirm email" under **Authentication → Providers → Email**.
4. Add your app URL (e.g. `https://tether-livid.vercel.app`) under **Authentication → URL Configuration**.

## Deploy

Import the repository into Vercel (Vite preset, build `npm run build`, output `dist`), add the four environment variables above for Production and Preview, and deploy. `vercel.json` is already configured for SPA routes and `?pod=CODE` invite links.

## Explainer video

The 9-scene walkthrough video is rendered with Remotion at [`tether-explainer/out/Tether_Explainer.mp4`](tether-explainer/out/Tether_Explainer.mp4) (`1920×1080`, `30 fps`, `32.7 MB`, `3:04`) with subtitles at [`tether-explainer/out/Tether_Explainer.srt`](tether-explainer/out/Tether_Explainer.srt). Scenes 4–8 use real Playwright screen recordings of the app against Supabase and `/api/coach` (with email/password inputs blurred).

> Note: `Tether_Explainer.mp4` (`32.7 MB`) is committed inside `tether-explainer/out/` so it is accessible straight from the repo (for instant inline streaming, download it or host a copy on YouTube/Drive).

## Privacy and safety

- Row Level Security policies in `supabase/schema.sql` restrict pod tables and private snaps to pod members. *(Verified live with 2 test accounts for join, check-in, Baton, nudge, progress, and account deletion; a separate 4th-account cross-pod outsider test against the live database has not yet been run.)*
- `/api/coach` verifies the signed-in Supabase JWT, caps requests at 10/day in Postgres, sends only the question and exercise name to Gemini (never names, emails, or snaps), and redirects pain/injury questions to a trainer or doctor.
- No diet, calorie, or medical advice.
- Workout plans are rule-based and not reviewed by a certified trainer.

## Limitations

- No password reset by email (no custom SMTP on the free tier; password change while signed in is supported).
- Exercise guidance is text only (no form GIFs or videos yet).
- Not yet tested with real beginner groups.
- A free Supabase project pauses after 7 days of inactivity (restore from the Supabase Dashboard).
- `gemini-flash-latest` experienced a `503` high-demand spike during testing; `gemini-flash-lite-latest` responded in ~1.5 s.
