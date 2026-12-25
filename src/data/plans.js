export const STARTING_LEVELS = [
  {
    id: 'never',
    label: 'Never been',
    shortLabel: 'Day 1 rookie',
    hint: 'Machines feel confusing. Start simple and private.',
    setsPerExercise: 2,
    tag: 'Zero-intimidation',
  },
  {
    id: 'few-times',
    label: 'Been a few times',
    shortLabel: 'Warming up',
    hint: 'Walked inside before, want a repeatable plan.',
    setsPerExercise: 2,
    tag: 'Steady build',
  },
  {
    id: 'consistent',
    label: 'Getting consistent',
    shortLabel: 'Building groove',
    hint: 'Going most weeks, want friends to keep it locked.',
    setsPerExercise: 3,
    tag: 'Consistency lock',
  },
]

export const QUIT_REASONS = [
  {
    id: 'unsure',
    label: "Don't know what to do",
    shortLabel: 'Guided clarity',
    hint: 'I wander around machines and leave early.',
    strategy: 'Clear machine + dumbbell stations with simple steps and mistake checks',
  },
  {
    id: 'awkward',
    label: 'Feel awkward alone',
    shortLabel: 'Low-spotlight',
    hint: 'It feels like everyone is watching my form.',
    strategy: 'Quiet corner moves, friend check-in nudges, and zero weight comparisons',
  },
  {
    id: 'no-time',
    label: 'No time',
    shortLabel: 'Express 20m',
    hint: 'Long gym splits clash with classes or work.',
    strategy: 'Tight 3-exercise stations with crisp 45s rest timers',
  },
]

export const EXERCISE_LIBRARY = {
  gobletSquat: {
    id: 'gobletSquat',
    name: 'Goblet Squat',
    station: 'Quiet floor mat · 1 light dumbbell',
    defaultSets: 2,
    defaultReps: '8–10 reps',
    restSeconds: 60,
    steps: [
      'Hold one light dumbbell close to your chest.',
      'Sit hips down and back, keeping chest tall.',
      'Press through both feet to stand up slowly.',
    ],
    mistake: 'Letting knees collapse inward or rounding your lower back.',
    easier: {
      name: 'Bodyweight Squat (Free Floor)',
      reps: '8 slow reps',
      tip: 'Find any open floor spot—arms out front, sit down partway, stand up slow.',
    },
    busySwap: {
      name: 'Reverse Lunge Hold',
      equipment: 'No dumbbell · open floor',
      reps: '6 reps per leg',
      tip: 'Step one foot back softly, drop knee partway, push back tall.',
    },
  },
  chestPressMachine: {
    id: 'chestPressMachine',
    name: 'Seated Chest Press Machine',
    station: 'Selector machine · chest zone',
    defaultSets: 2,
    defaultReps: '10 reps',
    restSeconds: 60,
    steps: [
      'Line handles up with the middle of your chest.',
      'Press forward smoothly without locking elbows hard.',
      'Return slowly for 2 seconds with shoulders relaxed.',
    ],
    mistake: 'Shrugging shoulders upward or letting the stack slam down.',
    easier: {
      name: 'Wall Push-Ups (No Equipment)',
      reps: '8–10 slow reps',
      tip: 'Hands flat on any clear wall, lower chest gently toward it, then push away.',
    },
    busySwap: {
      name: 'Floor Dumbbell Chest Press',
      equipment: 'Mat + light dumbbells (no machine)',
      reps: '10 slow reps',
      tip: 'Lie on a mat with elbows touching gently, then press straight up.',
    },
  },
  latPulldown: {
    id: 'latPulldown',
    name: 'Lat Pulldown',
    station: 'Cable machine · wide bar',
    defaultSets: 2,
    defaultReps: '10 reps',
    restSeconds: 60,
    steps: [
      'Lock thighs under the pad, grip bar wide.',
      'Pull elbows down gently toward your sides.',
      'Control the bar back up until arms straighten.',
    ],
    mistake: 'Leaning way back and swinging your torso to yank the bar.',
    easier: {
      name: 'Floor Prone Pull-Down Squeeze',
      reps: '10 slow squeezes',
      tip: 'Lie face down on a mat, lift chest slightly, and pull elbows toward ribs.',
    },
    busySwap: {
      name: 'Standing Bent-Over Dumbbell Row',
      equipment: 'Light dumbbells (no cable)',
      reps: '10 controlled reps',
      tip: 'Hinge hips slightly, pull light weights toward your waist, lower slow.',
    },
  },
  seatedRow: {
    id: 'seatedRow',
    name: 'Seated Cable Row',
    station: 'Low cable · V-handle',
    defaultSets: 2,
    defaultReps: '10 reps',
    restSeconds: 60,
    steps: [
      'Sit tall with feet braced and spine neutral.',
      'Pull handle toward your belly, squeezing back gently.',
      'Extend arms slowly without slumping forward.',
    ],
    mistake: 'Rocking back and forth instead of using your upper back.',
    easier: {
      name: 'Standing T-Squeeze (No Equipment)',
      reps: '12 gentle reps',
      tip: 'Open arms wide in a quiet corner and squeeze shoulder blades together for 2s.',
    },
    busySwap: {
      name: 'Single-Arm Dumbbell Row',
      equipment: '1 light dumbbell (no cable)',
      reps: '8 reps per side',
      tip: 'Stagger feet, brace free hand on knee, pull weight toward your hip.',
    },
  },
  legPress: {
    id: 'legPress',
    name: 'Seated Leg Press',
    station: 'Leg machine · lower body',
    defaultSets: 2,
    defaultReps: '10 reps',
    restSeconds: 60,
    steps: [
      'Plant feet shoulder-width in the platform center.',
      'Push legs smooth with a soft knee bend.',
      'Lower slowly while keeping lower back glued flat.',
    ],
    mistake: 'Locking knees straight at the top of the push.',
    easier: {
      name: 'Wall Sit Hold (No Equipment)',
      reps: '20–30 sec hold',
      tip: 'Slide back flat against any quiet wall and hold knees partway bent.',
    },
    busySwap: {
      name: 'Step-Back Split Squat',
      equipment: 'Bodyweight (no leg machine)',
      reps: '8 reps per leg',
      tip: 'Long stance, drop back knee gently toward the floor, stand smoothly.',
    },
  },
  gluteBridge: {
    id: 'gluteBridge',
    name: 'Floor Glute Bridge',
    station: 'Quiet stretching mat',
    defaultSets: 2,
    defaultReps: '12 reps',
    restSeconds: 45,
    steps: [
      'Lie on your back, knees bent, feet flat.',
      'Press heels down and lift hips straight.',
      'Pause 1 second at top, then lower calmly.',
    ],
    mistake: 'Arching your lower back too high at the top.',
    easier: {
      name: 'Half-Range Heel Press (Mat Only)',
      reps: '8 calm reps',
      tip: 'Lift hips just a couple inches off the mat and stay steady.',
    },
    busySwap: {
      name: 'Standing Good Morning',
      equipment: 'Standing · no mat needed',
      reps: '10 slow hinges',
      tip: 'Hands behind ears, push hips straight back with soft knees, stand tall.',
    },
  },
  shoulderPress: {
    id: 'shoulderPress',
    name: 'Seated Dumbbell Shoulder Press',
    station: 'Upright bench · light dumbbells',
    defaultSets: 2,
    defaultReps: '8–10 reps',
    restSeconds: 60,
    steps: [
      'Start light dumbbells at ear height, back braced.',
      'Press tall overhead smoothly while exhaling.',
      'Lower back to ear height under control.',
    ],
    mistake: 'Flaring elbows straight out or arching your lower back.',
    easier: {
      name: 'Standing Wall Angels (No Equipment)',
      reps: '8 slow slides',
      tip: 'Back against a clear wall, glide arms up into a Y and back down slowly.',
    },
    busySwap: {
      name: 'Standing Lateral Raise',
      equipment: 'Light dumbbells (no bench)',
      reps: '10 gentle reps',
      tip: 'Lift arms out to shoulder height slowly, pause, lower calm.',
    },
  },
  deadBug: {
    id: 'deadBug',
    name: 'Dead Bug Core Hold',
    station: 'Quiet stretching mat',
    defaultSets: 2,
    defaultReps: '6 per side',
    restSeconds: 45,
    steps: [
      'Lie flat, arms up, knees bent at 90 degrees.',
      'Press lower back softly toward the mat.',
      'Lower opposite arm and heel, then return slowly.',
    ],
    mistake: 'Rushing so your lower back pops off the floor.',
    easier: {
      name: 'Alternating Heel Taps (Mat Only)',
      reps: '6 slow taps/side',
      tip: 'Keep hands resting flat and tap one heel down at a time.',
    },
    busySwap: {
      name: 'Standing Cross-Body Knee Lift',
      equipment: 'Standing · no mat needed',
      reps: '8 slow lifts/side',
      tip: 'Lift knee toward opposite elbow smoothly while standing tall.',
    },
  },
  inclineWalk: {
    id: 'inclineWalk',
    name: 'Easy Incline Treadmill Walk',
    station: 'Treadmill · low speed',
    defaultSets: 1,
    defaultReps: '6–8 min',
    restSeconds: 30,
    steps: [
      'Pick an easy pace where you can talk comfortably.',
      'Bump incline slightly (2–4%) and walk tall.',
      'Drop incline to 0% for the last minute.',
    ],
    mistake: 'Cranking speed too high or hanging off the handrails.',
    easier: {
      name: 'Easy March / Floor Walk (5 min)',
      reps: '5 easy minutes',
      tip: 'Skip the line—march lightly in place or walk a quiet corridor loop.',
    },
    busySwap: {
      name: 'Stationary Bike Easy Spin',
      equipment: 'Upright bike (no treadmill)',
      reps: '6 easy minutes',
      tip: 'Light resistance, relaxed cadence—aim for an easy talk-test pace.',
    },
  },
  dumbbellCurl: {
    id: 'dumbbellCurl',
    name: 'Supported Dumbbell Curl',
    station: 'Corner bench · light dumbbells',
    defaultSets: 2,
    defaultReps: '10 reps',
    restSeconds: 45,
    steps: [
      'Pin upper arms calmly beside your ribs.',
      'Curl light dumbbells smoothly toward your shoulders.',
      'Lower slowly for 2 seconds without swinging.',
    ],
    mistake: 'Swinging hips forward to heave heavy weights up.',
    easier: {
      name: 'Standing Wall Palm Press (No Weights)',
      reps: '6 × 5 sec hold',
      tip: 'Press palms gently upward against a door frame or underside of a railing.',
    },
    busySwap: {
      name: 'Resistance Band Bicep Curl',
      equipment: 'Loop band (no dumbbells/bench)',
      reps: '12 smooth reps',
      tip: 'Stand on the band, tuck elbows tight, curl smoothly to chest height.',
    },
  },
  cableTricep: {
    id: 'cableTricep',
    name: 'Rope Tricep Pushdown',
    station: 'Cable tower · rope attachment',
    defaultSets: 2,
    defaultReps: '10 reps',
    restSeconds: 45,
    steps: [
      'Tuck elbows snugly close to your sides.',
      'Push rope ends down until arms straighten comfortably.',
      'Return hands up to chest height slowly.',
    ],
    mistake: 'Letting elbows drift forward away from your ribs.',
    easier: {
      name: 'Wall Tricep Press (No Equipment)',
      reps: '8 easy reps',
      tip: 'Place forearms on a clear wall and press softly back to straight arms.',
    },
    busySwap: {
      name: 'Overhead Dumbbell Extension',
      equipment: '1 light dumbbell (no cable)',
      reps: '10 slow reps',
      tip: 'Hold one light weight overhead, bend elbows behind head, straighten gently.',
    },
  },
  plankHold: {
    id: 'plankHold',
    name: 'Knee / Full Plank Hold',
    station: 'Quiet stretching mat',
    defaultSets: 2,
    defaultReps: '20 sec hold',
    restSeconds: 45,
    steps: [
      'Line elbows directly under your shoulders on the mat.',
      'Hold a straight line from head to knees or toes.',
      'Breathe slowly and stop before hips sag.',
    ],
    mistake: 'Holding your breath or letting your hips dip down.',
    easier: {
      name: 'Wall Plank Hold (No Equipment)',
      reps: '20 sec calm hold',
      tip: 'Lean forearms straight onto a clear wall—zero mat or floor pressure needed.',
    },
    busySwap: {
      name: 'Standing Suitcase March',
      equipment: '1 light dumbbell (no mat)',
      reps: '20 sec per side',
      tip: 'Hold one light weight at your side and march slowly without leaning.',
    },
  },
}

const PLAN_TEMPLATES = {
  'never:unsure': [
    { day: 1, title: 'Machine Basics Tour', focus: 'Full body · easy pins', exercises: ['inclineWalk', 'chestPressMachine', 'seatedRow'] },
    { day: 2, title: 'Lower Body Starter', focus: 'Legs · calm pace', exercises: ['legPress', 'gluteBridge', 'deadBug'] },
    { day: 3, title: 'Upper Push & Pull', focus: '2 simple machines', exercises: ['chestPressMachine', 'latPulldown', 'inclineWalk'] },
    { day: 4, title: 'Corner Core & Stretch', focus: 'Low-pressure mat', exercises: ['inclineWalk', 'gluteBridge', 'plankHold'] },
    { day: 5, title: 'Confidence Repeats', focus: 'Moves you know', exercises: ['gobletSquat', 'seatedRow', 'dumbbellCurl'] },
    { day: 6, title: 'Arms & Easy Walk', focus: 'Light & playful', exercises: ['cableTricep', 'dumbbellCurl', 'inclineWalk'] },
    { day: 7, title: 'Week 1 Victory Circuit', focus: 'You know the floor now', exercises: ['gobletSquat', 'chestPressMachine', 'latPulldown', 'plankHold'] },
  ],
  'never:awkward': [
    { day: 1, title: 'Quiet Corner Setup', focus: '1 bench · zero glare', exercises: ['inclineWalk', 'gobletSquat', 'gluteBridge'] },
    { day: 2, title: 'Mat & Core Calm', focus: 'Stretching zone', exercises: ['deadBug', 'gluteBridge', 'plankHold'] },
    { day: 3, title: 'Light Dumbbell Flow', focus: 'Grab & stay at 1 spot', exercises: ['gobletSquat', 'shoulderPress', 'dumbbellCurl'] },
    { day: 4, title: 'Treadmill Reset', focus: 'Headphones on', exercises: ['inclineWalk', 'plankHold', 'deadBug'] },
    { day: 5, title: 'Seated Machine Dip', focus: 'Try 2 calm stations', exercises: ['chestPressMachine', 'seatedRow', 'inclineWalk'] },
    { day: 6, title: 'One-Bench Full Body', focus: 'No machine hopping', exercises: ['gobletSquat', 'shoulderPress', 'dumbbellCurl'] },
    { day: 7, title: 'Pod Victory Lap', focus: 'Own your space', exercises: ['inclineWalk', 'chestPressMachine', 'seatedRow', 'plankHold'] },
  ],
  'never:no-time': [
    { day: 1, title: '18-Min Entry Trio', focus: 'Fast first win', exercises: ['chestPressMachine', 'seatedRow', 'gobletSquat'] },
    { day: 2, title: 'Express Lower & Core', focus: '3 moves · done', exercises: ['legPress', 'gluteBridge', 'plankHold'] },
    { day: 3, title: 'Quick Upper Reset', focus: 'No waiting lines', exercises: ['latPulldown', 'shoulderPress', 'cableTricep'] },
    { day: 4, title: 'Fast Walk + Core', focus: 'Low setup time', exercises: ['inclineWalk', 'deadBug', 'plankHold'] },
    { day: 5, title: 'One-Pair Dumbbell Blast', focus: 'Single station', exercises: ['gobletSquat', 'shoulderPress', 'dumbbellCurl'] },
    { day: 6, title: 'Express Back & Chest', focus: 'Crisp 45s rests', exercises: ['chestPressMachine', 'seatedRow', 'cableTricep'] },
    { day: 7, title: 'Week 1 Speed Loop', focus: 'Smooth & quick', exercises: ['gobletSquat', 'chestPressMachine', 'latPulldown'] },
  ],
  'few-times:unsure': [
    { day: 1, title: 'Full-Body Anchor', focus: 'Clear order, zero drift', exercises: ['gobletSquat', 'chestPressMachine', 'seatedRow', 'deadBug'] },
    { day: 2, title: 'Lower & Glute Form', focus: 'Steady knees & hips', exercises: ['legPress', 'gluteBridge', 'inclineWalk'] },
    { day: 3, title: 'Back & Shoulders', focus: 'Clean pull control', exercises: ['latPulldown', 'shoulderPress', 'dumbbellCurl'] },
    { day: 4, title: 'Active Reset Day', focus: 'Easy mat + walk', exercises: ['inclineWalk', 'deadBug', 'plankHold'] },
    { day: 5, title: 'Upper Push Focus', focus: 'Slow lowering reps', exercises: ['chestPressMachine', 'shoulderPress', 'cableTricep'] },
    { day: 6, title: 'Balanced Pull & Legs', focus: 'No guesswork', exercises: ['gobletSquat', 'seatedRow', 'dumbbellCurl'] },
    { day: 7, title: 'Week 1 Check-Point', focus: 'Repeat your faves', exercises: ['gobletSquat', 'chestPressMachine', 'latPulldown', 'plankHold'] },
  ],
  'few-times:awkward': [
    { day: 1, title: 'Low-Traffic Push & Legs', focus: 'Simple floor spots', exercises: ['inclineWalk', 'gobletSquat', 'shoulderPress'] },
    { day: 2, title: 'Corner Core Stability', focus: 'Zero crowds', exercises: ['gluteBridge', 'deadBug', 'plankHold'] },
    { day: 3, title: 'Headphones Upper Pull', focus: 'Cable + dumbbells', exercises: ['seatedRow', 'dumbbellCurl', 'inclineWalk'] },
    { day: 4, title: 'Calm Bench Session', focus: 'All at one bench', exercises: ['gobletSquat', 'shoulderPress', 'dumbbellCurl'] },
    { day: 5, title: 'Two-Machine Test', focus: 'Confident adjustments', exercises: ['chestPressMachine', 'latPulldown', 'deadBug'] },
    { day: 6, title: 'Easy Legs & Walk', focus: 'Smooth recovery', exercises: ['legPress', 'gluteBridge', 'inclineWalk'] },
    { day: 7, title: 'Iron Club Finale', focus: 'Check in with pod', exercises: ['gobletSquat', 'chestPressMachine', 'seatedRow', 'plankHold'] },
  ],
  'few-times:no-time': [
    { day: 1, title: '20-Min Full Body', focus: 'No fluff sets', exercises: ['chestPressMachine', 'seatedRow', 'gobletSquat'] },
    { day: 2, title: 'Quick Lower Push', focus: '3 crisp stations', exercises: ['legPress', 'gluteBridge', 'deadBug'] },
    { day: 3, title: 'Upper Express', focus: 'Push + pull + arms', exercises: ['latPulldown', 'shoulderPress', 'cableTricep'] },
    { day: 4, title: 'Short Walk + Plank', focus: 'Keep rhythm alive', exercises: ['inclineWalk', 'plankHold', 'deadBug'] },
    { day: 5, title: 'Dumbbell Speed Trio', focus: 'Stay at 1 rack', exercises: ['gobletSquat', 'shoulderPress', 'dumbbellCurl'] },
    { day: 6, title: 'Fast Cable Circuit', focus: 'Back + chest + tris', exercises: ['chestPressMachine', 'seatedRow', 'cableTricep'] },
    { day: 7, title: 'Week 1 Express Closer', focus: 'Lock 100% fast', exercises: ['gobletSquat', 'latPulldown', 'chestPressMachine'] },
  ],
  'consistent:unsure': [
    { day: 1, title: 'Structured Upper A', focus: 'Balanced push & pull', exercises: ['chestPressMachine', 'latPulldown', 'shoulderPress', 'cableTricep'] },
    { day: 2, title: 'Structured Lower A', focus: 'Controlled depth', exercises: ['gobletSquat', 'legPress', 'gluteBridge', 'deadBug'] },
    { day: 3, title: 'Walk + Core Support', focus: 'Stay fresh', exercises: ['inclineWalk', 'plankHold', 'deadBug'] },
    { day: 4, title: 'Upper Pull Focus', focus: 'Clean scapular squeeze', exercises: ['seatedRow', 'latPulldown', 'dumbbellCurl', 'cableTricep'] },
    { day: 5, title: 'Lower + Stability', focus: 'Steady tempo', exercises: ['gobletSquat', 'gluteBridge', 'plankHold'] },
    { day: 6, title: 'Full-Body Rhythm', focus: 'Smooth flow', exercises: ['chestPressMachine', 'seatedRow', 'shoulderPress', 'inclineWalk'] },
    { day: 7, title: 'Club Anchor Session', focus: 'Set Week 2 tone', exercises: ['gobletSquat', 'chestPressMachine', 'latPulldown', 'plankHold'] },
  ],
  'consistent:awkward': [
    { day: 1, title: 'Single-Bench Strength', focus: 'Stay planted, zero fuss', exercises: ['gobletSquat', 'shoulderPress', 'dumbbellCurl', 'plankHold'] },
    { day: 2, title: 'Machine Flow (Quiet)', focus: '2 nearby pins', exercises: ['chestPressMachine', 'seatedRow', 'deadBug'] },
    { day: 3, title: 'Lower Control Day', focus: 'Own the pace', exercises: ['legPress', 'gluteBridge', 'inclineWalk'] },
    { day: 4, title: 'Upper Cable Trio', focus: 'Minimal setup changes', exercises: ['latPulldown', 'seatedRow', 'cableTricep'] },
    { day: 5, title: 'Mat Core + Arms', focus: 'Quiet zone', exercises: ['deadBug', 'plankHold', 'dumbbellCurl'] },
    { day: 6, title: 'Easy Full Reset', focus: 'Zero comparison', exercises: ['inclineWalk', 'gobletSquat', 'shoulderPress'] },
    { day: 7, title: 'Iron Club Finale', focus: 'Close Week 1 strong', exercises: ['gobletSquat', 'chestPressMachine', 'seatedRow', 'plankHold'] },
  ],
  'consistent:no-time': [
    { day: 1, title: 'Express Push & Pull', focus: '22-min anchor', exercises: ['chestPressMachine', 'seatedRow', 'shoulderPress'] },
    { day: 2, title: 'Express Legs & Core', focus: 'Big moves first', exercises: ['gobletSquat', 'legPress', 'plankHold'] },
    { day: 3, title: 'Quick Arms & Walk', focus: 'Low mental load', exercises: ['dumbbellCurl', 'cableTricep', 'inclineWalk'] },
    { day: 4, title: 'Back & Shoulders Fast', focus: 'Crisp rest timer', exercises: ['latPulldown', 'shoulderPress', 'deadBug'] },
    { day: 5, title: 'Speed Lower Trio', focus: 'Zero wandering', exercises: ['legPress', 'gluteBridge', 'plankHold'] },
    { day: 6, title: 'Fast Upper Flush', focus: 'Chest + back + tris', exercises: ['chestPressMachine', 'seatedRow', 'cableTricep'] },
    { day: 7, title: 'Club Sprint Closer', focus: '20-min seal', exercises: ['gobletSquat', 'chestPressMachine', 'latPulldown'] },
  ],
}

export function generateRuleBasedPlan(levelId, quitReasonId) {
  const level = STARTING_LEVELS.find((l) => l.id === levelId) || STARTING_LEVELS[0]
  const reason = QUIT_REASONS.find((r) => r.id === quitReasonId) || QUIT_REASONS[0]
  const key = `${level.id}:${reason.id}`
  const template = PLAN_TEMPLATES[key] || PLAN_TEMPLATES['never:unsure']

  const days = template.map((entry) => {
    const exercises = entry.exercises.map((exId) => {
      const base = EXERCISE_LIBRARY[exId]
      const sets = exId === 'inclineWalk' ? 1 : level.setsPerExercise
      const restSeconds = reason.id === 'no-time' ? Math.max(30, base.restSeconds - 15) : base.restSeconds
      return {
        ...base,
        sets,
        reps: base.defaultReps,
        restSeconds,
      }
    })
    const totalSets = exercises.reduce((sum, ex) => sum + ex.sets, 0)
    return {
      day: entry.day,
      label: `Day ${entry.day}`,
      title: entry.title,
      note: entry.focus,
      exercises,
      totalSets,
    }
  })

  return {
    id: key,
    levelId: level.id,
    levelLabel: level.label,
    quitReasonId: reason.id,
    quitReasonLabel: reason.label,
    planName: `${level.tag} · ${reason.shortLabel}`,
    summary: `Built by transparent rules for "${level.label}" + "${reason.label}": ${reason.strategy.toLowerCase()}.`,
    startSets: days[0].totalSets,
    endSets: days[6].totalSets,
    startExercises: days[0].exercises.length,
    endExercises: days[6].exercises.length,
    safetyNote: 'Use a light, comfortable weight. Never push through sharp pain—tap "Easier option" anytime. No medical claims.',
    days,
  }
}

export const RESCUE_REASONS = [
  {
    id: 'exhausted',
    label: 'Exhausted',
    emoji: '🫠',
    headline: 'Legs turned to jelly.',
    cardLine: 'Zero gas left for the gym floor tonight. Can you hit 1 bonus set to save our 3AM Iron Club ring?',
    friendReply: 'Got you. Knocking out 1 bonus set right now so the ring stays at 100%.',
  },
  {
    id: 'exams',
    label: 'Exams',
    emoji: '📚',
    headline: 'Trapped in notes.',
    cardLine: 'Syllabus won round one today. Passing the baton for 1 bonus set so nobody drifts.',
    friendReply: 'Go crush that exam. Covering your share with 1 bonus set!',
  },
  {
    id: 'busy',
    label: 'Busy',
    emoji: '🏃',
    headline: 'Schedule wiped me.',
    cardLine: 'Missed my gym window completely—calling in a Clutch Save bonus set.',
    friendReply: 'Say less. One bonus set added so 3AM Iron Club stays intact.',
  },
]

export const MERCY_OPTIONS = [
  {
    id: 'treadmill-walk',
    label: '5-min easy treadmill walk',
    detail: '0% incline, headphones on, zero rush—just keep the habit warm.',
    duration: '5 min',
    kind: 'walk',
  },
  {
    id: 'stretch-shoulders',
    label: '5-min chest & shoulder stretch',
    detail: 'Gentle doorway stretch + arm circles at home or on the mat.',
    duration: '5 min',
    kind: 'stretch',
  },
  {
    id: 'stretch-hips',
    label: '5-min hip & hamstring stretch',
    detail: 'Easy seated fold and knee hugs after sitting all day.',
    duration: '5 min',
    kind: 'stretch',
  },
]

export const MOOD_OPTIONS = [
  { id: 'proud', emoji: '😌', label: 'Glad I went' },
  { id: 'charged', emoji: '⚡', label: 'Energized' },
  { id: 'brave', emoji: '🫶', label: 'Felt brave' },
  { id: 'tired', emoji: '😴', label: 'Tired win' },
  { id: 'funny', emoji: '🤣', label: 'Zero ego' },
]

export const REACTION_OPTIONS = [
  { id: 'fire', emoji: '🔥', label: 'Fire' },
  { id: 'clap', emoji: '👏', label: 'Clap' },
  { id: 'iron', emoji: '🏋️', label: 'Iron' },
  { id: 'flex', emoji: '💪', label: 'Clutch' },
]

export const NUDGE_PRESETS = [
  { id: 'got_this', emoji: '💪', text: 'You got this — even 5 min counts.' },
  { id: 'waiting', emoji: '🟢', text: 'Ring is waiting on you, zero rush.' },
  { id: 'proud', emoji: '🙌', text: 'Proud of you for showing up today.' },
  { id: 'easy_day', emoji: '🫶', text: 'Take the Easier Option if tired today.' },
]

export const WEEK_TWO_CHALLENGES = [
  {
    id: 'new-machine',
    title: 'Try 1 New Machine Together',
    detail: 'Each friend picks one unfamiliar machine this week and ticks 2 calm sets.',
  },
  {
    id: 'three-full-rings',
    title: '3 Full 100% Gym Days',
    detail: 'Lock the whole pod ring at 100% three times next week—weights never compared.',
  },
  {
    id: 'mercy-shield',
    title: 'Zero-Guilt Full Week',
    detail: 'Show up all 7 days using guided sets, a 5-min Mercy walk/stretch, or a Clutch Save.',
  },
]
