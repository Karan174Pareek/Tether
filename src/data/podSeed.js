export const POD_META = {
  name: '3AM Iron Club',
  code: 'IRON-3AM',
  invitePath: '?pod=IRON-3AM',
  tagline: 'Never walk into the gym alone.',
}

export const INITIAL_FRIENDS = [
  {
    id: 'priya',
    name: 'Priya',
    initials: 'PR',
    accent: '#A3FF12',
    activity: 'Upper-body cables · 3 moves done',
    effortPct: 100,
    status: 'done',
    mood: '😌',
    caption: 'First time adjusting the lat pulldown pin without panicking. Win.',
    voiceLabel: '0:04 · "Used the easier option on set 2, still felt great"',
    planNote: 'Own plan: 100% complete (no weights compared)',
    snapVariant: 'cable',
    snapTime: '8:14 PM',
    bonusSets: 0,
    clutchSaves: 0,
    joined: true,
    reactions: { fire: 1, clap: 1, iron: 2, flex: 0 },
    userReacted: {},
  },
  {
    id: 'aarav',
    name: 'Aarav',
    initials: 'AA',
    accent: '#FF6B35',
    activity: 'Lower body & mat · 3 moves done',
    effortPct: 100,
    status: 'done',
    mood: '⚡',
    caption: 'Zero idea what to do last week. Today ticked every goblet squat set.',
    voiceLabel: '0:05 · "Karan lock yours in and we hit 100%!"',
    planNote: 'Own plan: 100% complete (no calories tracked)',
    snapVariant: 'mat',
    snapTime: '7:42 PM',
    bonusSets: 0,
    clutchSaves: 0,
    joined: true,
    reactions: { fire: 2, clap: 0, iron: 1, flex: 1 },
    userReacted: {},
  },
]

export const DAY_SNAP_COPY = {
  1: {
    priya: {
      activity: 'Upper-body cables · 3 moves done',
      caption: 'First time adjusting the lat pulldown pin without panicking. Win.',
      snapTime: '8:14 PM',
    },
    aarav: {
      activity: 'Lower body & mat · 3 moves done',
      caption: 'Zero idea what to do last week. Today ticked every goblet squat set.',
      snapTime: '7:42 PM',
    },
  },
  2: {
    priya: {
      activity: 'Bench & mat · 3 moves done',
      caption: 'Empty corner bench secured. Finish your sets to unblur the gym pic.',
      snapTime: '6:55 PM',
    },
    aarav: {
      activity: 'Incline walk & cables · 3 moves done',
      caption: 'Post-set fist bump waiting behind this blur.',
      snapTime: '7:18 PM',
    },
  },
  7: {
    priya: {
      activity: 'Week 1 Finale · 4 moves done',
      caption: 'Day 7 inside the gym! Remember how nervous we were on Day 1?',
      snapTime: '8:02 PM',
    },
    aarav: {
      activity: 'Week 1 Finale · 4 moves done',
      caption: 'Walked straight to the machines like we actually belong here.',
      snapTime: '7:35 PM',
    },
  },
}

export const SIMULATED_WEEK_BASELINE = [
  { day: 1, state: 'hit', label: 'Guided sets done' },
  { day: 2, state: 'hit', label: 'Unlocked snaps' },
  { day: 3, state: 'rescued', label: 'Bonus-set save' },
  { day: 4, state: 'mercy', label: 'Mercy stretch (5m)' },
  { day: 5, state: 'hit', label: 'Guided sets done' },
  { day: 6, state: 'hit', label: 'Guided sets done' },
]
