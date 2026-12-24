# Tether — Product Idea & Spec

> **Tagline:** "Nobody drifts alone."
> **Note on evidence:** No user interviews, surveys, or external statistics were run for this interview task. All target-user behaviors and market comparisons below are **assumptions/hypotheses** to validate with real users.

---

## Page 1 Summary

- **Problem:** Beginners starting their fitness journey rarely fail because they lack workout videos—they quit because day 1 feels overwhelming, public feeds feel intimidating, calorie math breaks on home-cooked meals, and one missed day triggers the "ruined streak, quit until Monday" spiral.
- **Solution:** **Tether** is a zero-guilt co-op fitness app built for a private **pod of 3 friends**. Everyone contributes a `%` of their *own* daily goal (never raw calories) to a shared energy ring. Missing a day triggers **Mercy Mode** (5 minutes) or lets you **Pass the Baton** to a friend who adds +10 extra minutes to save the ring and earns the **Clutch Saver** badge.
- **USP:** Normalizes unequal beginners onto one shared scoreboard (`12-min walk = 100%`, `30-min gym = 100%`), turns a missed day into a team rescue instead of a streak reset, and removes calorie math entirely.
- **Gen Z Appeal:** Feels like a private 3-person group chat (*3AM Chai Walkers*), not a corporate wellness app—playful inside-joke energy, low-polish snap check-ins, and screenshot-worthy **Clutch Saver** and **Week 1 Recap** story cards.

---

## Target User (Assumed)

- ~18–24 year old college student or early-career beginner restarting fitness with 2 close friends (roommates, hostel mates, or gym-curious classmates).
- Eats mostly home-cooked, hostel mess, or shared meals (dal, roti, sabzi, poha, rajma chawal) where weighing grams is unrealistic.
- Uses WhatsApp/Instagram daily and avoids posting beginner workouts on public fitness feeds.

## What They Use Today (Observed Categories)

| Current tool | Works well for | Breaks down for beginners because |
|---|---|---|
| WhatsApp / IG group chat | Already open, funny banter | Check-ins get buried, no shared `%` effort ring, no rescue tokens or automatic recap |
| Strava / Nike Training Club | Runners/lifters who like metrics | Pace/distance comparisons can intimidate beginners (assumption) |
| MyFitnessPal / HealthifyMe | Strict macro/calorie trackers | Logging home-cooked meals feels like tedious homework (assumption) |
| YouTube follow-alongs | Free, zero setup | Solo experience—easy to skip on low-energy days |

## Key Features Built in the MVP

1. **Rule-based 2-question onboarding:** *"Where are you starting from?"* + *"What usually makes you quit?"* generates 1 of 9 visibly distinct 7-day ramps (transparent rules—explicitly **not** labeled "AI-generated").
2. **Shareable 3-person Invite flow:** Code `CHAI-3AM`, copyable URL (`?pod=CHAI-3AM`), Web Share API fallback, and simulated friend-join toggles.
3. **Pod Home (`3AM Chai Walkers`):** Shared 3-segment energy ring (starts at `67%`: Priya `100%` 12 min walk, Aarav `100%` 30 min gym, Karan pending), dynamic nudge banner, one-tap reactions (`🔥 👏 ☕ 💪`), and Day-2 blurred friend snaps.
4. **Daily Check-In sheet:** Simulated 3-second snap (or real photo upload), mood picker, simulated 4-sec voice note, optional home-food vibe card/photo with **zero calorie math**. Hits `100%` with confetti.
5. **Pass the Baton:** 2 weekly rescue tokens. Pick a reason (`Exhausted` / `Exams` / `Busy`) + friend (`Priya` / `Aarav`), preview a shareable rescue card, send. Friend covers `+10 extra min`, ring hits `100%`, friend earns **Clutch Saver**.
6. **Mercy Mode:** After a missed day, target shrinks to `5 min` with 3 gentle picks matched to your quit reason. Clearly badged as a **Mercy Save** so momentum stays honest.
7. **Recap (Day 7 unlock):** Shareable **1080×1920 PNG** story card (rendered natively on `<canvas>`) with Days Hit, Clutch Saves, Top Saver, Personal Progress (`5 min → 12 min`), and a Week 2 co-op challenge picker.
8. **Demo Panel:** `Reset`, `Simulate missed day`, `Jump to Day 2 (blurred snaps)`, and `Jump to Day 7`, with explicit labeling of simulated data.

## Answers to the Four Brief Questions

### 1. Consistency — Day 2, Day 7, and after a missed day
- **Day 2:** Friends' snaps stay blurred until you check in (or log a Mercy Save), creating curiosity instead of nagging notifications.
- **Day 7:** Unlocks the Week 1 Recap story card + a selectable Week 2 co-op challenge so finishing feels like starting the next chapter.
- **After a missed day:** **Mercy Mode** shrinks the goal to 5 minutes (no reset to zero, honestly tagged as *Mercy Save*), or **Pass the Baton** lets a friend cover the ring with a rescue token.

### 2. Fun — What makes a workout something to look forward to?
- Playful pod identity (*3AM Chai Walkers*), mood emojis, quick voice rants, one-tap reactions, and screenshot-worthy rescue cards (*"Brain battery at 4%"*, **Clutch Saver** badge).

### 3. Friends — What can friends do here that they can't in a group chat?
- Share a **normalized effort ring** where a 12-min walk and 30-min gym both contribute `100%`.
- Trade **finite rescue tokens** that actually transfer `+10 extra min` and award a persistent **Clutch Saver** badge.
- Gate **blurred Day-2 snaps** until check-in and auto-compile a **Day 7 shareable Story card**.

### 4. Gen Z — Why would a 20-year-old choose it and tell friends?
- Anti-influencer positioning (*"Nobody drifts alone"*), private 3-person pods with zero public leaderboard anxiety, and a **built-in 1→3 invite need** (you literally need 2 friends to fill the ring).

## Safety & Guardrails

- **No extreme diets or calorie math:** Optional home-food logging records meal vibes only—never grams, deficits, or weight targets.
- **No medical claims:** Plans are gentle rule-based movement suggestions; Mercy Mode explicitly reminds users to rest if unwell or injured.
- **Fairness cap:** Pass the Baton is limited to 2 tokens/week with a clear rotation note to reduce silent resentment.

## Honest Limitations (Current MVP)

- **Client-side only:** Uses `localStorage` with no backend database, real auth, push notifications, or cross-device sync.
- **Simulated social loop:** Priya and Aarav are simulated friends; camera snaps and voice clips are simulated (optional real image upload works locally in-browser).
- **No real-world validation yet:** Retention hooks (blurred snaps, Mercy Mode, token cap) have not been tested with real 3-person friend groups—see [ai-process.md](ai-process.md) for the specific risks flagged by the Critic agent.
