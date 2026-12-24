# Growth Loop — Tether (Assumptions & Hypotheses)

> **Important:** Everything below is an **untested growth hypothesis**—no paid tests, waitlists, or viral-coefficient measurements have been run.

## 1. How the first users find Tether

1. **College hostel / campus micro-seeding (assumed highest intent):**
   - Friends already sit together in 3–4 person groups complaining about *"starting Monday"* or post-exam sluggishness.
   - Start with small campus fitness/walking circles or hostel corridors rather than broad public app-store ads.
2. **Relatable short-form content (no transformation flexing):**
   - Reels/Shorts built around everyday beginner humor: *"My friend passed the baton at 11 PM because of syllabus anxiety"*, *"POV: Dal-roti logged with zero calorie math"*, *"3AM Chai Walkers Day 7 Recap"*.
   - End-frame links directly to a frictionless web/PWA pod preview (`?pod=CHAI-3AM`).
3. **Interactive demo link in bio:**
   - Because Tether is a fast mobile-first PWA with zero mandatory signup wall, a viewer can tap once, build their 7-day rule-based plan, and generate a pod code in under 60 seconds.

## 2. How each user brings 2 friends (Built-in 1 → 3 loop)

- **Structural reason to invite (not a spammy referral discount):**
  - You start a pod at `33%` capacity; a single person cannot close the shared energy ring alone.
  - Inviting 2 friends feels helpful and funny (*"Join 3AM Chai Walkers so I don't drift—your 10-min walk counts as 100%"*) instead of begging for referral points.
- **Two shareable artifacts designed for WhatsApp & Instagram Stories:**
  1. **Pass the Baton Rescue Card** (mid-week): Dramatic, funny SOS card (*"Brain battery at 4%"*) that friends screenshot and drop into group chats.
  2. **Day 7 Recap Story PNG** (`1080×1920`, rendered in-app via `<canvas>`): Highlights `Days Hit`, `Clutch Saves`, `Top Saver`, and `5 min → 12 min` progress with `"Nobody drifts alone."` branding and Week 2 challenge tag.
- **Zero-embarrassment sharing:** Because the recap never displays body weight, raw calories, or gym PRs, beginners feel comfortable posting it publicly.

## 3. Biggest Growth Risks to Test First

- **3-friend flake risk:** If 1 of 3 friends never joins (or churns on Day 3), does the creator abandon immediately? Test whether a "duo fallback" or quick friend-swap rescues activation.
- **Notification fatigue vs. curiosity:** Test whether blurred Day-2 snaps lift Day-2 check-ins or frustrate tired users.
- **Week-2 drop-off:** Test whether the Day-7 Week 2 co-op challenge actually triggers a second week of check-ins.

## 4. Simple Experiments to Run Next (Once Backend Exists)

1. Run a **7-day WhatsApp-paired pilot** with 5 real 3-person pods to measure: pod completion rate (3/3 joined), Day-2 return, Day-7 completion, and how often *Pass the Baton* vs *Mercy Mode* gets used.
2. Track **invite-to-join conversion** on `?pod=CODE` links before building any public feed or paid acquisition.
