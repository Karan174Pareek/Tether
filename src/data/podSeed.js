export const POD_META = {
  name: '3AM Chai Walkers',
  code: 'CHAI-3AM',
  invitePath: '?pod=CHAI-3AM',
  tagline: 'Nobody drifts alone.',
}

export const INITIAL_FRIENDS = [
  {
    id: 'priya',
    name: 'Priya',
    initials: 'PR',
    accent: '#A3FF12',
    activity: '12 min walk',
    effortPct: 100,
    status: 'done',
    mood: '😌',
    caption: 'Breeze near the chai stall hit different tonight.',
    voiceLabel: '0:04 · "Zero regrets stepping out for 12 mins"',
    foodNote: 'Poha + chai logged (no calorie math)',
    snapVariant: 'sky',
    snapTime: '8:14 PM',
    extraMinutes: 0,
    clutchSaves: 0,
    joined: true,
    reactions: { fire: 1, clap: 1, chai: 2, flex: 0 },
    userReacted: {},
  },
  {
    id: 'aarav',
    name: 'Aarav',
    initials: 'AA',
    accent: '#FF6B35',
    activity: '30 min gym',
    effortPct: 100,
    status: 'done',
    mood: '⚡',
    caption: 'Did not want to go. Went anyway. Legs negotiating peace.',
    voiceLabel: '0:05 · "Bro tell Karan we saved the ring half already"',
    foodNote: 'Dal + 2 roti + curd (no calorie math)',
    snapVariant: 'gym',
    snapTime: '7:42 PM',
    extraMinutes: 0,
    clutchSaves: 0,
    joined: true,
    reactions: { fire: 2, clap: 0, chai: 0, flex: 1 },
    userReacted: {},
  },
]

export const DAY_SNAP_COPY = {
  1: {
    priya: {
      activity: '12 min walk',
      caption: 'Breeze near the chai stall hit different tonight.',
      snapTime: '8:14 PM',
    },
    aarav: {
      activity: '30 min gym',
      caption: 'Did not want to go. Went anyway. Legs negotiating peace.',
      snapTime: '7:42 PM',
    },
  },
  2: {
    priya: {
      activity: '14 min sunset loop',
      caption: 'Found the loudest parrot on lane 4—check in to see the sky pic.',
      snapTime: '6:55 PM',
    },
    aarav: {
      activity: '28 min pull day',
      caption: 'Post-set chai debate waiting behind this blur.',
      snapTime: '7:18 PM',
    },
  },
  7: {
    priya: {
      activity: '16 min victory walk',
      caption: 'Day 7 locked. Best streak we have actually kept.',
      snapTime: '8:02 PM',
    },
    aarav: {
      activity: '32 min full body',
      caption: 'From "maybe Monday" to Week 1 done.',
      snapTime: '7:35 PM',
    },
  },
}

export const SIMULATED_WEEK_BASELINE = [
  { day: 1, state: 'hit', label: 'Full win' },
  { day: 2, state: 'hit', label: 'Unlocked snaps' },
  { day: 3, state: 'rescued', label: 'Clutch save' },
  { day: 4, state: 'mercy', label: 'Mercy save (5m)' },
  { day: 5, state: 'hit', label: 'Full win' },
  { day: 6, state: 'hit', label: 'Full win' },
]
