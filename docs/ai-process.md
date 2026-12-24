# AI Process — Tether

> Status: Phase 1 decisions confirmed by Karan. Moving into Phase 2 (Build).
> Epistemic note: All behavioral hypotheses and market observations below are **untested assumptions** or general product patterns—no user interviews, surveys, or external statistics have been run for this project.

## Starting Idea & Alternatives on the Table

1. **Tether (Starting Idea):** A zero-guilt co-op fitness app for a pod of 3 friends. Shared energy ring measured in % of personal effort (never raw calories), "Pass the Baton" rescue tokens so a friend can cover your missed day, "Mercy Mode" (5-minute floor after a missed day), and lightweight snap/food check-ins with no calorie math.
2. **Alternative A — Fitness Bingo / GhostWalk (Competitive-Playful):** A friend group gets a shared 3×3 weekly bingo card (e.g., "10-min terrace walk," "stretch during YouTube ad," "eat one fruit," "post a post-walk sky pic"). Friends race to knock out squares or steal a weekly "crown." High novelty and laugh factor; weaker protection against comparison or falling behind.
3. **Alternative B — PocketCoach (Solo-First, Quiet Sharing):** A beginner solo app that gives one tiny daily action plus plain-language home-food tips (zero calorie logging) and sends a weekly summary card to a group chat if you opt in. Zero dependency on friends staying active; weaker moat vs. any existing habit tracker or WhatsApp group.

---

## Agent 1: Researcher

### Why beginners quit (hypotheses to validate)
- **No clear first step:** Beginners open a fitness app and face 500 workouts, macro targets, and equipment lists. Choice paralysis hits before day 1 ends.
- **Fear of being watched:** Public feeds (Strava, Instagram) reward pace, physique, and transformation pics. Someone walking 12 minutes feels embarrassed next to someone running 10 km.
- **Generic plans break on real weeks:** A rigid Mon–Sat split ignores exams, late-night shifts, travel, and low energy. One missed day triggers the "ruined my streak, might as well quit" spiral.
- **Calorie tracking fatigue & home-food mismatch:** Weighing dal, roti, sabzi, and hostel mess meals is exhausting and inaccurate. Logging feels like homework, so people stop after a few days.
- **Slow visible progress:** Physical change takes weeks, while apps punish you immediately when you miss a day. Early effort feels invisible.

### What beginners actually use today (observed categories, no usage stats claimed)
- **WhatsApp / Instagram group chats:** Free, already open all day, zero setup—great for banter, terrible for tracking shared progress, equalizing effort, or keeping check-ins from getting buried under memes.
- **YouTube follow-alongs:** Free and approachable, zero accountability or friend loop.
- **Strava / Nike Training Club / Cult:** Strong for people who already identify as runners/lifters; intimidating or overly prescriptive for a true beginner (assumption).
- **MyFitnessPal / HealthifyMe:** Heavy on food logging and calorie math; helpful for disciplined trackers, exhausting for casual beginners eating home-cooked meals (assumption).
- **BeReal-style habit loops (reference pattern, not fitness):** Demonstrates curiosity around friend check-ins and low-polish, unedited moments—though novelty fatigue is a known risk.

### Researcher's take on the 3 ideas
- **Tether** directly hits "fear of being watched" (3-person private pod), "slow visible progress" (daily ring hits 100%), "all-or-nothing collapse" (Mercy Mode + rescue tokens), and "calorie fatigue" (optional photo, zero math).
- **Fitness Bingo** is strong on "fun" and "no clear first step," but still exposes lagging friends and doesn't solve what happens after exams or a rough week.
- **PocketCoach** lowers onboarding risk if friends flake, but doesn't fix loneliness—the exact reason many beginners abandon YouTube/habit apps.

---

## Agent 2: Product Lead

### Ruthless prioritization: what actually matters for a v1 MVP
To beat a group chat *and* ship a polished, testable product cleanly, v1 should only keep mechanics that fail inside WhatsApp:
1. **Normalized effort ring (% of personal goal, not raw minutes/calories):** Priya's 12-min walk = 100%, Aarav's 30-min gym = 100%. WhatsApp can't make unequal beginners feel like equals on the same scoreboard.
2. **Pass the Baton (finite rescue tokens):** Converts a missed day from guilt into a team play—a friend takes +10 min to save your share and earns "Clutch Saver." Finite tokens (e.g., 2) create real tension and prevent spam.
3. **Mercy Mode (5-minute recovery goal):** Automatically shrinks the next-day bar after a miss instead of resetting a streak to zero.
4. **Rule-based onboarding (2 questions → distinct 7-day plan):** Gives a clear first step on minute one without pretending to be medical/AI coaching.
5. **Blurred Day-2 snaps + Day-7 recap unlock:** Gives a concrete reason to return on Day 2 ("what did Priya post?") and Day 7 (a shareable trophy).
6. **Lightweight check-in (snap, mood, voice note, optional home-food photo):** Zero typing, zero calorie math, zero friction.

### What I would explicitly cut from v1
- Calorie/macro calculators, barcode scanners, meal databases (directly contradicts the brief).
- Public feeds, follower counts, global leaderboards (triggers fear of being watched).
- Exercise video libraries (commoditized by YouTube, bloats scope).
- Wearable/GPS/step sync (adds permissions friction and breaks demo reliability).
- AI chat coach (risks generic fluff and unsafe medical/diet advice; rules are transparent and predictable).

### Product Lead's trade-off view
- **Keep Tether as the core**, borrow **one** lightweight playful cue from **Fitness Bingo** (micro-copy/challenge tags on Day 7 unlock) without adding a second game system.
- **Reject PocketCoach as the primary product**, because without real co-op state there is no defensible reason to exist alongside a notes app + YouTube.

---

## Agent 3: Marketer

### Why a 20-year-old chooses Tether and tells 2 friends
- **Built-in 3-person viral unit:** You literally cannot complete the ring alone. Every active user has a concrete, non-cringey reason to text two roommates or college friends ("Join *3AM Chai Walkers* so our ring doesn't die—you only need 10 min").
- **Anti-fitness-influencer positioning:** *"Nobody drifts alone."* Speaks to friends who want to feel better without turning into 5 AM protein-shake content creators.
- **Zero-embarrassment sharing:** You never post your weight, calories, or workout video. The shareable artifact is a **status card** (*"Clutch Saver," "5 min → 12 min," "Pod Days Hit"*), styled for Instagram/WhatsApp Stories.
- **Tone & inside-joke energy:** Pod names like *3AM Chai Walkers* feel like a group chat, not a corporate wellness app.

### How Gen Z finds it (assumptions to test later)
- Short, relatable reels/memes targeting "starting Monday again," hostel walks, and exam-week fitness collapse—never before/after transformation photos.
- College clubs, hostel floors, and WhatsApp study/friend groups where 3-person pods already naturally exist.

### Marketer's pushback on Product Lead
- "Mercy Mode" and "zero-guilt co-op" sound kind, **but kindness alone doesn't get shared.** People screenshot *drama, inside jokes, and clutch saves*. Make the "Pass the Baton" rescue card and "Clutch Saver" badge genuinely funny/dramatic enough that friends send them to the group chat voluntarily.
- Warning: If the **invite flow** requires creating an account before previewing the pod, Gen Z bounces. Keep the invite link preview dead simple.

---

## Agent 4: Critic

### Hard objections against Tether
1. **The 3-friend dependency trap (biggest structural risk):** If Priya gets busy and Aarav stops opening the app on Day 3, Karan is staring at a dead 33% ring. A co-op app can *amplify* quitting if the pod dissolves. *Mitigation to consider:* What happens when a friend ghosts—graceful pause, duo mode, or gentle swap?
2. **Moral hazard / resentment in "Pass the Baton":** On paper it's wholesome. In real life, if the same friend keeps getting rescued during exam week, does the "Clutch Saver" start feeling like they're carrying dead weight? Finite tokens help, *only if* there's a cool-down or cap.
3. **Blurred snaps as a dark pattern:** Hiding friends' snaps until you check in creates curiosity on Day 2—but could also feel manipulative or annoying on Day 5 when you're genuinely tired. Users might mute notifications.
4. **Mercy Mode watering down the ring:** If 5 minutes gets you 100%, could friends stop taking the ring seriously? The distinction between a normal win and a Mercy recovery needs to feel honest without shaming.
5. **The WhatsApp test (brutal version):** Couldn't 3 friends agree in WhatsApp: "walk 10 mins, send a pic"? *What Tether must visibly prove:* normalized effort % across mismatched levels, finite rescue tokens + extra-10-min transfer, Mercy scaling, and instant recap generation. If any of those feel decorative, the product fails the test.
6. **Alternative A (Fitness Bingo) critique:** Fun for week 1, dies in week 3 once squares feel repetitive; still lets one fit friend sweep the board.
7. **Alternative B (PocketCoach) critique:** Honest and resilient to flaking, **but forgettable**—hard to explain in one sentence why a 20-year-old would download it or tell friends.
8. **MVP honesty risk:** This build uses localStorage and simulated friend activity (`Priya`, `Aarav`). If the UI hides that or calls rule-based plans "AI-generated," interviewers will lose trust immediately. Label simulated data and rule-based logic transparently.

---

## Key Disagreements Between Agents

| Topic | For | Against / Caution |
|---|---|---|
| **Co-op dependency (3-person pod)** | **Marketer & Product Lead:** Forces natural 1→3 invites and creates a moat vs. solo apps. | **Critic:** If 2 friends churn on Day 3, the 1 motivated user gets dragged down too. |
| **Blurred snaps (Day-2 return)** | **Product Lead:** Concrete curiosity hook ("see what friends posted"). | **Critic:** Can feel like withholding/guilt if overused, clashing with "zero-guilt." |
| **Rescue tokens (Pass the Baton)** | **Marketer & Product Lead:** Most screenshot-worthy, uniquely anti-WhatsApp mechanic. | **Critic:** Risk of one friend carrying the others and breeding resentment without clear caps. |
| **Tone: Warm vs. Playful/Dramatic** | **Researcher:** Beginners are anxious—keep it calm, gentle, low-pressure. | **Marketer:** Calm wellness apps don't spread; lean into playful banter and "Clutch Saver" drama. |
| **Bingo / Alternative mechanics** | **Marketer:** Extra novelty makes week 1 fun. | **Product Lead:** Adding bingo bloats the core loop; keep one crisp challenge mechanic. |

---

## Karan's Decisions (Confirmed)

Karan confirmed proceeding with the recommended **Tether** direction and balanced guardrails:
- **Primary concept:** **Tether** — zero-guilt co-op fitness for a pod of 3 friends (*3AM Chai Walkers*).
- **Rejected as primary product:** **PocketCoach** (rejected because solo-first removes the core co-op moat vs. a notes app + YouTube) and **Fitness Bingo** as a full standalone game (rejected to avoid bloating v1 and creating comparison pressure). Borrowed only one lightweight cue: a **Week 2 co-op challenge card** on Day 7 unlock.
- **Blurred Day-2 snaps:** **Kept (softened)** — friends' snaps stay blurred on Day 2 until Karan checks in, giving a concrete curiosity return hook, with a calm non-guilty tone (and they also unlock automatically on Mercy Save).
- **Pass the Baton:** **Kept with guardrails** — 2 rescue tokens, screenshot-worthy rescue card, +10 extra min cover, *Clutch Saver* badge, plus a rotation note so one friend doesn't feel stuck carrying the pod.
- **Mercy Mode:** **Kept with honest badge** — 5-minute goal after a missed day completes the ring at 100% and is clearly tagged as a **Mercy Save** (keeps momentum without pretending it was a full session).
- **Tone:** **Balanced** — warm and zero-guilt toward effort, playful and inside-joke friendly on rescue cards, pod naming, and story recaps.
- **Honesty:** Simulated friends (`Priya`, `Aarav`), simulated snap/voice capture, and rule-based 7-day plans are explicitly labeled in the UI. No fake "AI-generated" labels or invented metrics.
