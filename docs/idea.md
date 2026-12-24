# Tether — Product Idea & Spec

> **Tagline:** "Never walk into the gym alone."
> **Pod:** `3AM Iron Club`
> **Note on evidence:** No user interviews, surveys, or external statistics were run for this project. All target-user behaviors and market comparisons below are **untested assumptions/hypotheses**.

---

## Page 1 Summary

- **Problem:** Gym beginners walk inside feeling watched, unsure how machines work or what order to follow, embarrassed to lift light weights, and one missed day triggers the "quit until next month" spiral.
- **Solution:** **Tether** pairs a **calm, guided beginner gym workout** (3–4 moves with simple steps, one common mistake, sets × reps, set ticks, rest timer, and an easier option) with a **private 3-friend pod** (*3AM Iron Club*). The ring tracks `%` of each person's *own* plan (never weights or calories).
- **USP:** Combines beginner-safe gym guidance *with* zero-guilt co-op mechanics: `2 of 3 done = 67%` regardless of weight lifted, **Pass the Baton** (1 bonus set rescue → **Clutch Saver** badge), and **Mercy Mode** (5-minute stretch or easy treadmill walk after a missed day).
- **Gen Z Appeal:** Feels like a private 3-person club (*3AM Iron Club*) instead of a gym-bro leaderboard—anti-intimidation tone, low-effort gym snaps, one-tap reactions, and screenshot-worthy **Clutch Saver** and **Day 7 Recap** story cards.

---

## Target User (Assumed)

- ~18–24 year old college student or early-career beginner joining a gym with 1–2 friends (or starting solo and pulling 2 friends in).
- Intimidated by crowded racks, unfamiliar cables/machines, and comparison culture on public fitness feeds.
- Wants to finish a calm 20–30 min session without pretending to be a fitness influencer.

## What They Use Today (Observed Categories)

| Current tool | Works well for | Breaks down for nervous gym beginners because |
|---|---|---|
| WhatsApp / IG group chat | Banter, easy check-ins | No guided workout steps, no rest timer, no shared `%` effort ring, no rescue tokens |
| YouTube / TikTok reels | Free exercise demos | Hard to follow mid-workout in a crowded gym, no friend accountability |
| Heavy lifting loggers (Hevy/Strong style) | Experienced lifters tracking PRs | Built around kg/plates/volume comparisons—intimidating on Day 1 (assumption) |
| Public social fitness apps | Runners/lifters who like feeds | Public stats amplify fear of being watched (assumption) |

## Key Features Built in This Update

1. **Rule-based Gym Onboarding:** *"How familiar is the gym?"* (`Never been` / `Been a few times` / `Getting consistent`) + *"What usually makes you quit?"* (`Don't know what to do` / `Feel awkward alone` / `No time`) → 9 visibly distinct 7-day gym plans (explicitly **not** labeled "AI-generated").
2. **Invite Your Pod:** Code `IRON-3AM` (`?pod=IRON-3AM`), copy/share link, and simulated friend-join toggle.
3. **Guided Workout Check-In:** 3–4 beginner moves per day with **max 3 short one-line steps**, one common mistake callout, sets × reps, tick-per-set checkboxes, working countdown rest timer (Pause / `+15s` / Skip), **no-machine / no-bench "Easier option"** toggle per exercise, mood emoji, and optional simulated/uploaded gym snap. *(No weight tracking, PR charts, or muscle diagrams—explicitly rejected.)*
4. **Shared Effort Ring (`67%` → `100%`):** Each friend contributes `%` of their own plan—never comparing weights or calories.
5. **Pass the Baton:** 2 weekly rescue tokens + rotation rule (**the same friend cannot be asked to rescue twice in a row**). Friend does **1 bonus set** covering Karan's share and earns **Clutch Saver**.
6. **Mercy Mode:** After a missed day, offers a **5-minute stretch or easy treadmill walk** with zero guilt and an honest **Mercy Save** badge.
7. **Day 2 & Day 7 Retention + Reactions:** Blurred friend snaps on Day 2 until check-in (or Mercy Save), Day 7 recap unlock with a new co-op gym challenge, and one-tap reactions (`🔥 👏 🏋️ 💪`).
8. **Recap (`1080×1920` PNG Story export):** Shows Days Hit, Clutch Saves, Top Saver, and Personal Progress (`start sets → end sets`, never weights/calories).
9. **Demo Panel:** `Reset`, `Simulate missed day`, `Jump to Day 2 (blurred snaps)`, `Jump to Day 7`, and a clearly labelled `Demo shortcut: Tick all workout sets` (removed from the main workout UI).
10. **Safe `localStorage` migration (`v1 → v2`):** Legacy keys (`couch`, `walker`, `boring`, `tiring`, `extraMinutes`, `chai` reactions) and malformed entries migrate safely without crashing.

## Safety & Guardrails

- **No medical claims or extreme advice:** Exercises include light-weight reminders, common-mistake cues, and a no-machine/no-bench "Easier option" swap. Mercy Mode reminds users to rest first if unwell or injured.
- **No weight/calorie comparisons:** Only `%` of personal plan completion and personal set progression appear anywhere in the app or recap card.
- **No secrets:** Client-only prototype using `localStorage`—zero API keys.

## Honest Limitations

- **No email password reset:** Disabled on the free-tier setup (no custom SMTP). Users can change their password while signed in.
- **No avatar uploads:** Profiles use initials badges to stay fast and free-tier lean.
- **Free Supabase inactivity pause:** Free projects pause after 7 days of inactivity and must be restored from the Supabase Dashboard.
- **Text-only exercise cues (no GIFs/videos):** Moves are limited to 3 short one-line text steps + 1 common mistake cue; real beginner form GIFs or short loop videos would make the floor experience clearer in a future version.
- **Live 3-account verification pending:** Branch `real-backend` wires Auth, Postgres, Realtime, Storage, and RLS end-to-end, while offline evaluators can still use the clearly labelled **Try demo (sample data)** button. Full 3-account live Supabase testing requires connecting a real Supabase project.
- **Unvalidated product assumptions:** Real gym-floor usability (one-handed rest timer, rotation rules, Mercy Mode framing) needs testing with real beginners.
