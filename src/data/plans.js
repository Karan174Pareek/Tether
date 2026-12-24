export const STARTING_LEVELS = [
  {
    id: 'couch',
    label: 'Just off the couch',
    shortLabel: 'Fresh start',
    hint: 'Zero streak right now. Short wins first.',
    baseMinutes: 5,
    peakMinutes: 12,
    tag: 'Gentle ramp',
  },
  {
    id: 'walker',
    label: 'Occasional walker',
    shortLabel: 'Moving a bit',
    hint: 'A walk or stretch once or twice a week.',
    baseMinutes: 10,
    peakMinutes: 18,
    tag: 'Steady groove',
  },
  {
    id: 'consistent',
    label: 'Getting consistent',
    shortLabel: 'Building rhythm',
    hint: 'Showing up often, want friends to stick with it.',
    baseMinutes: 18,
    peakMinutes: 28,
    tag: 'Momentum lock',
  },
]

export const QUIT_REASONS = [
  {
    id: 'no-time',
    label: 'No time',
    shortLabel: 'Packed days',
    hint: 'Classes, work, or commutes squeeze everything out.',
    strategy: 'Micro-bursts under your normal break time',
  },
  {
    id: 'boring',
    label: 'Boring alone',
    shortLabel: 'Needs company',
    hint: 'Doing reps solo feels like silent homework.',
    strategy: 'Music, call-and-walk, and friend-snap nudges',
  },
  {
    id: 'tiring',
    label: 'Too tiring',
    shortLabel: 'Burns out fast',
    hint: 'Day 1 goes too hard, Day 3 feels impossible.',
    strategy: 'Low-drain movement with built-in breathers',
  },
]

const ACTIVITY_BANK = {
  'couch:no-time': [
    { title: 'Hallway / balcony loop', note: 'Before checking your phone twice.' },
    { title: 'Stairs once + water break', note: 'No gym outfit needed.' },
    { title: 'Desk & neck reset', note: 'Roll shoulders between lectures.' },
    { title: 'Chai-run fast walk', note: 'Park slightly further than usual.' },
    { title: 'One-song pace & stretch', note: 'Pick a track under 4 min, loop it.' },
    { title: 'Evening terrace stroll', note: 'Let the day settle with fresh air.' },
    { title: 'Pod Victory Loop', note: 'Lock Day 7 and unlock your story card.' },
  ],
  'couch:boring': [
    { title: 'Voice-note walk', note: 'Record a 1-min rant for the pod while moving.' },
    { title: 'Sky-pic stroll', note: 'Snap the evening sky as proof.' },
    { title: 'Podcast shuffle', note: 'Walk until one comedy clip ends.' },
    { title: '3-song living room groove', note: 'Zero choreography, maximum vibes.' },
    { title: 'Call-a-friend lap', note: 'Pace the room during a catch-up call.' },
    { title: 'Sunset chai walk', note: 'Bonus points for spotting a dog.' },
    { title: 'Pod Victory Loop', note: 'Same route as Day 1—notice it feels easier.' },
  ],
  'couch:tiring': [
    { title: 'Slow morning stretch', note: 'Feet flat, breathe slow, wake up gently.' },
    { title: 'Easy flat-ground walk', note: 'Talk-test pace: you should still chat easily.' },
    { title: 'Wall push-ups + shakeout', note: 'Light strength without soreness.' },
    { title: 'Post-dinner 1000-step drift', note: 'Easy on energy, great for sleep.' },
    { title: 'Seated mobility flow', note: 'Back, wrists, ankles—5 calm minutes.' },
    { title: 'Breezy evening stroll', note: 'Stop while you still feel fresh.' },
    { title: 'Pod Victory Loop', note: 'Finish with gas left in the tank.' },
  ],
  'walker:no-time': [
    { title: 'Split walk (5 + 5 min)', note: 'Morning kettle + evening wind-down.' },
    { title: 'Brisk coffee/chai errand', note: 'Turn a chore into today’s ring.' },
    { title: 'Post-lunch reset lap', note: 'Beat the afternoon crash fast.' },
    { title: 'Quick core + stretch', note: 'Mat optional, done before a shower.' },
    { title: 'Two-song power pace', note: 'Short, punchy, straight to check-in.' },
    { title: 'Commute buffer walk', note: 'Get off one stop early.' },
    { title: 'Pod Sprint Finale', note: 'Crisp loop to seal Week 1 at 100%.' },
  ],
  'walker:boring': [
    { title: 'Playlist discovery walk', note: 'Rate one new track in your snap.' },
    { title: 'Photo scavenger stroll', note: 'Find something lime-green outside.' },
    { title: 'Phone-call pace session', note: 'Chat with Priya or Aarav on speaker.' },
    { title: 'New-lane exploration', note: 'Take one street you usually skip.' },
    { title: 'Dance break cardio', note: 'Four high-energy tracks, zero judges.' },
    { title: 'Golden-hour loop', note: 'Catch sunset light for the pod feed.' },
    { title: 'Co-op Chai Walk', note: 'Sync the final check-in with your pod.' },
  ],
  'walker:tiring': [
    { title: 'Cruise-pace walk', note: 'Smooth rhythm, zero breathless sprints.' },
    { title: 'Gentle yoga flow', note: 'Stretch hips and tight hamstrings.' },
    { title: 'Light bodyweight trio', note: 'Slow squats, wall push, easy planks.' },
    { title: 'Recovery sunset stroll', note: 'Reset legs after a heavy study/work day.' },
    { title: 'Breath + spine opener', note: 'Easy pace that leaves you calmer.' },
    { title: 'Easy park loop', note: 'Consistent beat, soft recovery.' },
    { title: 'Steady Week-1 Closer', note: 'Feel better after than before you started.' },
  ],
  'consistent:no-time': [
    { title: 'Focused 18-min circuit', note: 'Zero scrolling between sets.' },
    { title: 'Tempo walk or light jog', note: 'Hard effort inside a tiny slot.' },
    { title: 'Upper-body express', note: 'Push, pull, plank—done in 20.' },
    { title: 'Stairs + mobility blast', note: 'Quick heart-rate lift, zero commute.' },
    { title: 'Quick core + brisk lap', note: 'Keep the engine warm on busy days.' },
    { title: 'Fast-pack weekend walk', note: 'Out the door before plans start.' },
    { title: 'Pod Anchor Session', note: 'Set the tone for Week 2.' },
  ],
  'consistent:boring': [
    { title: 'Interval DJ walk/jog', note: 'Push on the chorus, float on the verse.' },
    { title: 'New-route challenge', note: 'Try a fresh loop, snap a checkpoint.' },
    { title: 'Gym + snap check-in', note: 'Share the weirdest gym moment, not a flex.' },
    { title: 'Friend-duel step lap', note: 'Send a playful voice note mid-set.' },
    { title: 'Stair-climb soundtrack', note: 'Beat yesterday’s song count.' },
    { title: 'Outdoor mat & sunlight', note: 'Take strength outside for a change.' },
    { title: 'Pod Anchor Finale', note: 'Bring the group into Week 2 together.' },
  ],
  'consistent:tiring': [
    { title: 'Controlled strength set', note: 'Stop 2 reps before burnout.' },
    { title: 'Zone-2 easy walk/jog', note: 'Steady aerobic base, low fatigue.' },
    { title: 'Mobility + light core', note: 'Protect joints so Week 2 feels easy.' },
    { title: 'Balanced gym session', note: 'Moderate weights, long enough rest.' },
    { title: 'Active recovery walk', note: 'Flush tired legs without grinding.' },
    { title: 'Long breezy stroll', note: 'Build stamina without exhaustion.' },
    { title: 'Smooth Peak Day', note: 'Strong, steady, zero burnout.' },
  ],
}

const FOOD_TIPS = {
  'no-time': 'Quick swap idea: keep roasted chana, fruit, or curd handy—no calorie counting needed.',
  boring: 'Make one meal colorful today and snap it—your pod sees vibes, not macro numbers.',
  tiring: 'Pair regular home food with an extra glass of water after your session. Zero extreme rules.',
}

const MERCY_OPTIONS = {
  'no-time': [
    { id: 'stairs-2', label: '5-min hallway or stair loop', detail: 'Fits between two reels or kettle boils' },
    { id: 'stretch-desk', label: '5-min shoulder & back reset', detail: 'Right beside your chair or bed' },
    { id: 'water-walk', label: '5-min pace with water glass', detail: 'Easy reset without changing clothes' },
  ],
  boring: [
    { id: 'one-song', label: '5-min one-song dance/pace', detail: 'Blast one favorite track—zero rules' },
    { id: 'sky-step', label: '5-min sky-pic balcony walk', detail: 'Step out, grab one photo for the pod' },
    { id: 'voice-lap', label: '5-min voice-note rant lap', detail: 'Walk while updating Priya & Aarav' },
  ],
  tiring: [
    { id: 'easy-stretch', label: '5-min floor or bed stretch', detail: 'Slow breathing, zero sweat required' },
    { id: 'slow-drift', label: '5-min slow corridor drift', detail: 'Easy enough to do in slippers' },
    { id: 'neck-roll', label: '5-min calm neck & hip flow', detail: 'Finish calmer than you started' },
  ],
}

function rampMinutes(base, peak, dayIndex) {
  const weights = [0, 0.25, 0.4, 0.55, 0.7, 0.85, 1]
  return Math.round(base + (peak - base) * weights[dayIndex])
}

export function generateRuleBasedPlan(levelId, quitReasonId) {
  const level = STARTING_LEVELS.find((l) => l.id === levelId) || STARTING_LEVELS[0]
  const reason = QUIT_REASONS.find((r) => r.id === quitReasonId) || QUIT_REASONS[1]
  const key = `${level.id}:${reason.id}`
  const bank = ACTIVITY_BANK[key] || ACTIVITY_BANK['couch:boring']

  const days = bank.map((item, idx) => ({
    day: idx + 1,
    label: `Day ${idx + 1}`,
    title: item.title,
    note: item.note,
    minutes: rampMinutes(level.baseMinutes, level.peakMinutes, idx),
  }))

  return {
    id: key,
    levelId: level.id,
    levelLabel: level.label,
    quitReasonId: reason.id,
    quitReasonLabel: reason.label,
    planName: `${level.tag} · ${reason.shortLabel}`,
    summary: `Built by transparent rules for "${level.label}" + "${reason.label}": ${reason.strategy.toLowerCase()}.`,
    startMinutes: days[0].minutes,
    endMinutes: days[6].minutes,
    foodTip: FOOD_TIPS[reason.id],
    mercyOptions: MERCY_OPTIONS[reason.id],
    days,
  }
}

export const RESCUE_REASONS = [
  {
    id: 'exhausted',
    label: 'Exhausted',
    emoji: '🫠',
    headline: 'Brain battery at 4%.',
    cardLine: 'Today I traded my legs for a blanket. Save our 3AM Chai Walkers ring?',
    friendReply: 'Got you. Adding +10 extra min on my walk so the ring stays alive.',
  },
  {
    id: 'exams',
    label: 'Exams',
    emoji: '📚',
    headline: 'Buried in notes.',
    cardLine: 'My syllabus just won round one. Passing the baton so our ring doesn’t drift.',
    friendReply: 'Go ace that exam. I’ll knock out +10 extra min for the pod.',
  },
  {
    id: 'busy',
    label: 'Busy',
    emoji: '🏃',
    headline: 'Calendar ate the day.',
    cardLine: 'Zero free minutes today—calling in a Clutch Save for the squad.',
    friendReply: 'Say less. Covering your share with +10 extra min right now.',
  },
]

export const HOME_FOOD_SAMPLES = [
  {
    id: 'dal-roti',
    label: 'Dal + 2 Roti + Sabzi',
    note: 'Classic home thali · no calorie math needed',
    accent: '#A3FF12',
    icon: '🍲',
  },
  {
    id: 'poha-chai',
    label: 'Poha + Cutting Chai',
    note: 'Morning fuel logged as a vibe, not a spreadsheet',
    accent: '#FF6B35',
    icon: '☕',
  },
  {
    id: 'rajma-chawal',
    label: 'Rajma Chawal + Curd',
    note: 'Comfort bowl · zero guilt, zero grams weighed',
    accent: '#A3FF12',
    icon: '🍛',
  },
]

export const MOOD_OPTIONS = [
  { id: 'proud', emoji: '😌', label: 'Glad I moved' },
  { id: 'charged', emoji: '⚡', label: 'Energized' },
  { id: 'tired', emoji: '😴', label: 'Sleepy win' },
  { id: 'funny', emoji: '🤣', label: 'Chaotic good' },
  { id: 'steady', emoji: '🙂', label: 'Steady' },
]

export const REACTION_OPTIONS = [
  { id: 'fire', emoji: '🔥', label: 'Fire' },
  { id: 'clap', emoji: '👏', label: 'Clap' },
  { id: 'chai', emoji: '☕', label: 'Chai' },
  { id: 'flex', emoji: '💪', label: 'Clutch' },
]

export const WEEK_TWO_CHALLENGES = [
  {
    id: 'sunset-trio',
    title: '3 Sunset Terrace Walks',
    detail: 'All 3 friends check in during golden hour, three times next week.',
  },
  {
    id: 'no-zero-food',
    title: '5 Home-Food Vibe Snaps',
    detail: 'Share regular dal-roti, poha, or mess plates with zero calorie counting.',
  },
  {
    id: 'mercy-shield',
    title: 'Zero-Guilt Full Week',
    detail: 'Keep the ring at 100% all 7 days using real wins, Mercy Saves, or a Clutch Save.',
  },
]
