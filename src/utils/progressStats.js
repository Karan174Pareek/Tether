function diffDaysIso(startIso, endIso) {
  const s = new Date(`${startIso}T00:00:00Z`).getTime()
  const e = new Date(`${endIso}T00:00:00Z`).getTime()
  return Math.floor((e - s) / 86400000)
}

export function computeMyProgress({ checkIns, userId, weekStartDate, todayIso }) {
  const mine = (checkIns || []).filter((ci) => ci && ci.user_id === userId)

  const workouts = mine.filter((ci) => ci.kind === 'workout')
  const mercySaves = mine.filter((ci) => ci.kind === 'mercy')
  const rescuedDays = mine.filter((ci) => ci.kind === 'rescued')

  const totalSessions = workouts.length + mercySaves.length
  const totalSets = workouts.reduce((sum, ci) => sum + (Number(ci.sets_done) || 0), 0)

  const startIso = weekStartDate || todayIso
  const currentWeekNumber = Math.max(1, Math.floor(diffDaysIso(startIso, todayIso) / 7) + 1)

  const weekBuckets = {}
  for (const ci of mine) {
    if (!ci.pod_date) continue
    const wk = Math.max(1, Math.floor(diffDaysIso(startIso, ci.pod_date) / 7) + 1)
    if (!weekBuckets[wk]) {
      weekBuckets[wk] = { week: wk, sessions: 0, sets: 0, workouts: 0, mercy: 0, rescued: 0 }
    }
    if (ci.kind === 'workout') {
      weekBuckets[wk].sessions += 1
      weekBuckets[wk].workouts += 1
      weekBuckets[wk].sets += Number(ci.sets_done) || 0
    } else if (ci.kind === 'mercy') {
      weekBuckets[wk].sessions += 1
      weekBuckets[wk].mercy += 1
    } else if (ci.kind === 'rescued') {
      weekBuckets[wk].rescued += 1
    }
  }

  const week1 = weekBuckets[1] || { week: 1, sessions: 0, sets: 0, workouts: 0, mercy: 0, rescued: 0 }
  const currentWeek = weekBuckets[currentWeekNumber] || {
    week: currentWeekNumber,
    sessions: 0,
    sets: 0,
    workouts: 0,
    mercy: 0,
    rescued: 0,
  }

  const recentMoves = []
  for (const ci of mine.slice(0, 6)) {
    const moves = Array.isArray(ci.exercises_done) ? ci.exercises_done : []
    recentMoves.push({
      id: ci.id || `${ci.pod_date}-${ci.kind}`,
      date: ci.pod_date,
      kind: ci.kind,
      setsDone: Number(ci.sets_done) || 0,
      setsTotal: Number(ci.sets_total) || 0,
      mercyLabel: ci.mercy_label || null,
      moves,
    })
  }

  return {
    totalSessions,
    totalSets,
    workoutsCount: workouts.length,
    mercyCount: mercySaves.length,
    rescuedCount: rescuedDays.length,
    currentWeekNumber,
    isSameWeek: currentWeekNumber === 1,
    week1,
    currentWeek,
    setDelta: currentWeek.sets - week1.sets,
    sessionDelta: currentWeek.sessions - week1.sessions,
    recentMoves,
  }
}
