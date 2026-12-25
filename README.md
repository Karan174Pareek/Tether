# Tether — 3AM Iron Club (`real-backend`)

> **Never walk into the gym alone.**
> A guided, zero-guilt co-op gym app for a pod of 3 beginners — powered by **Supabase Free** (Auth, Postgres, Realtime, Private Storage) + **Vercel Hobby**.

A **`Try demo (sample data)`** button on the login screen still opens the offline `localStorage` experience with simulated friends (`Priya`, `Aarav`) and the Demo Panel. Demo controls **never** appear inside real signed-in accounts.

---

## Free-Tier Setup (Supabase — ~5 minutes)

> **Heads up (Supabase Free tier):** Free projects **pause after 7 days of inactivity**. If your app stops loading after a quiet week, open the Supabase Dashboard and click **Restore project**.

1. Create a free project at [supabase.com](https://supabase.com).
2. **Disable email confirmation (required for no-SMTP free tier):**
   - Go to **Authentication → Providers → Email**
   - Turn **OFF** `Confirm email`
   - Click **Save**
3. **Run the database schema:**
   - Go to **SQL Editor → New query**
   - Paste the full contents of [`supabase/schema.sql`](supabase/schema.sql) and click **Run**
   - This creates all 6 tables (`profiles`, `pods`, `pod_members`, `check_ins`, `baton_requests`, `reactions`), RLS policies, advisory-locked RPCs, the **private `pod-snaps` Storage bucket**, and Realtime publication.
4. **Copy your keys locally:**
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Fill in from **Project Settings → API**:
     - `VITE_SUPABASE_URL` = Project URL
     - `VITE_SUPABASE_ANON_KEY` = `anon` `public` key
   - **NEVER** put the `service_role` key in `.env` or client code. `.env` is ignored by `.gitignore`.

---

## Run Locally

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

---

## Deploy to Vercel Hobby (100% Free)

1. Push the `real-backend` branch (or merge to `main` after testing).
2. Import the repo into Vercel (framework preset: **Vite**, build: `npm run build`, output: `dist`).
3. Add these **Environment Variables** in Vercel (**Settings → Environment Variables**) for Production & Preview:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `GEMINI_API_KEY` *(server-only — NO `VITE_` prefix!)*
   - `GEMINI_MODEL` *(server-only — e.g. `gemini-flash-latest`)*
4. Deploy. `vercel.json` is already configured so SPA routes and invite links (`https://your-app.vercel.app/?pod=IRON-XXXX`) load cleanly and carry the invite code right through sign-up.
5. In Supabase (**Authentication → URL Configuration**), set **Site URL** to your Vercel URL (e.g. `https://your-app.vercel.app`).

---

## What Is Built (vs. Limitations)

- **My Progress tab (`src/components/ProgressView.jsx`):** Shows sessions, sets ticked, and Week 1 vs current week comparison computed strictly from real check-in rows (zero weights, zero calories, zero fake numbers).
- **"Machine busy?" swap:** Every exercise has both an equipment-free **Easier option** and a different-equipment **Machine busy?** swap. The exact move performed (`standard`, `easier`, or `busy-swap`) saves in `check_ins.exercises_done`.
- **Cheer / nudge (`pod_nudges`):** Preset friendly messages sent to pod mates and delivered in-app via Supabase Realtime. Enforced server-side at **max 1 nudge per friend per day** (`UNIQUE(pod_id, from_user_id, to_user_id, pod_date)` + `send_pod_nudge` RPC).
- **AI Exercise Coach (`/api/coach`):** Vercel serverless function using the **Gemini API free tier**.
  - Add **server-only** env vars on Vercel (**never** `VITE_` prefixed!):
    - `GEMINI_API_KEY` — from Google AI Studio (free tier)
    - `GEMINI_MODEL` — e.g. `gemini-flash-latest` (check current free Flash IDs at https://ai.google.dev/gemini-api/docs/models)
  - Requires a verified signed-in Supabase user token (`Authorization: Bearer ...` checked against `/auth/v1/user`). Zero `service_role` key needed.
  - Enforces **10 questions/day per user** atomically in Postgres (`coach_usage` + `consume_coach_quota()` RPC).
  - Sends **only** `question` + `exerciseName` to Gemini (never names, emails, or snaps).
  - No medical/diet advice; pain/injury queries immediately tell the user to stop and ask a trainer or doctor. Answers are clearly labelled **`AI-generated`**.
- **Auth:** Email + password sign-up, sign-in, sign-out, persistent session, and **change password while signed in**.
  - *Limitation:* Password reset by email is intentionally disabled for the 100% free setup (no custom SMTP).
- **Profiles:** Display name, **initials badge** (avatar uploads skipped), onboarding answers, and personal rule-based 7-day gym plan (`src/data/plans.js` — never called "AI-generated").
- **Pods:** One pod per user (`UNIQUE(user_id)`), **max 3 members enforced in Postgres** via advisory-locked trigger, real invite code (`IRON-XXXX`) + Web Share API link (`?pod=IRON-XXXX`). Solo users see **"Invite your friends"** — no fake members.
- **Realtime:** `check_ins`, `baton_requests`, `reactions`, `pod_members`, and `pods` update live without refresh.
- **Pass the Baton (server-enforced):** Recipient must **accept or decline**. Token is used **only on accept**; pod ring updates **only after** the friend completes the bonus set (`complete_baton_bonus_set`). 2-token weekly cap and **no same friend twice in a row** are enforced inside Postgres RPCs.
- **Private snaps:** Client compresses images to **≤ 200 KB** JPEG before uploading to the private `pod-snaps` bucket; served only via 1-hour signed URLs to pod members. Day-2 friend snaps do not even request signed URLs until you check in (or log a Mercy Save). Users can delete their snaps or their entire account.
- **Exercise cues:** Capped at 3 short one-line text steps + 1 common mistake + bench/machine-free Easier option. *(Limitation: no form GIFs/videos yet.)*
- **No weight tracking, PR charts, or muscle diagrams** (explicitly rejected).
- **Testing note:** Local build and pure logic invariants were verified. End-to-end tests with 3 real separate Supabase accounts (invite, join, check-in, Baton accept/decline, outsider RLS rejection) **require your live Supabase project credentials** and have not been run against a live database yet.
