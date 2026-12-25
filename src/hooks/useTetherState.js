import { useEffect, useMemo, useState } from 'react'
import { generateRuleBasedPlan, QUIT_REASONS, RESCUE_REASONS, STARTING_LEVELS } from '../data/plans.js'
import { DAY_SNAP_COPY, INITIAL_FRIENDS, SIMULATED_WEEK_BASELINE } from '../data/podSeed.js'

const STORAGE_KEY = 'tether_pod_state_v1'
const SCHEMA_VERSION = 2

const LEGACY_LEVEL_MAP = {
  couch: 'never',
  walker: 'few-times',
  consistent: 'consistent',
  never: 'never',
  'few-times': 'few-times',
}

const LEGACY_REASON_MAP = {
  boring: 'awkward',
  tiring: 'unsure',
  'no-time': 'no-time',
  unsure: 'unsure',
  awkward: 'awkward',
}

function createInitialState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    screen: 'onboarding',
    activeTab: 'pod',
    onboarding: {
      levelId: 'never',
      quitReasonId: 'unsure',
      completed: false,
    },
    day: 1,
    rescueTokens: 2,
    lastRescuerId: null,
    missedDayActive: false,
    karan: {
      status: 'pending',
      effortPct: 0,
      checkIn: null,
      mercyChoice: null,
      rescuedBy: null,
      rescueReason: null,
    },
    friends: INITIAL_FRIENDS.map((f) => ({
      ...f,
      reactions: { ...f.reactions },
      userReacted: { ...f.userReacted },
    })),
    inviteJoined: {
      priya: true,
      aarav: false,
    },
    dayLog: {},
    week2ChallengeId: 'new-machine',
    week2Accepted: false,
    lastRescueEvent: null,
    toast: null,
  }
}

function clamp(num, min, max, fallback) {
  const n = Number(num)
  if (!Number.isFinite(n)) return fallback
  return Math.max(min, Math.min(max, Math.round(n)))
}

function sanitizeFriends(rawFriends, day) {
  const copy = DAY_SNAP_COPY[day] || DAY_SNAP_COPY[1]
  return INITIAL_FRIENDS.map((seed) => {
    const old = Array.isArray(rawFriends) ? rawFriends.find((f) => f && f.id === seed.id) : null
    const dayCopy = copy[seed.id] || {}
    const bonusSets = clamp(
      old?.bonusSets ?? (old?.extraMinutes > 0 ? Math.ceil(old.extraMinutes / 10) : 0),
      0,
      10,
      0
    )
    const clutchSaves = clamp(old?.clutchSaves, 0, 10, bonusSets)
    const rawRx = old?.reactions && typeof old.reactions === 'object' ? old.reactions : {}
    const rawUserRx = old?.userReacted && typeof old.userReacted === 'object' ? old.userReacted : {}

    const baseActivity = dayCopy.activity || seed.activity
    return {
      ...seed,
      activity: bonusSets > 0 ? `${baseActivity} (+${bonusSets} bonus set${bonusSets > 1 ? 's' : ''})` : baseActivity,
      caption: dayCopy.caption || seed.caption,
      snapTime: dayCopy.snapTime || seed.snapTime,
      bonusSets,
      clutchSaves,
      effortPct: clamp(old?.effortPct, 0, 100, seed.effortPct),
      reactions: {
        fire: clamp(rawRx.fire, 0, 999, seed.reactions.fire),
        clap: clamp(rawRx.clap, 0, 999, seed.reactions.clap),
        iron: clamp(rawRx.iron ?? rawRx.chai, 0, 999, seed.reactions.iron),
        flex: clamp(rawRx.flex, 0, 999, seed.reactions.flex),
      },
      userReacted: {
        fire: Boolean(rawUserRx.fire),
        clap: Boolean(rawUserRx.clap),
        iron: Boolean(rawUserRx.iron ?? rawUserRx.chai),
        flex: Boolean(rawUserRx.flex),
      },
    }
  })
}

export function migrateState(parsed) {
  const base = createInitialState()
  if (!parsed || typeof parsed !== 'object') return base

  const rawLevel = parsed.onboarding?.levelId
  const rawReason = parsed.onboarding?.quitReasonId
  const mappedLevel = LEGACY_LEVEL_MAP[rawLevel]
  const mappedReason = LEGACY_REASON_MAP[rawReason]

  const safeLevel = STARTING_LEVELS.some((l) => l.id === mappedLevel) ? mappedLevel : base.onboarding.levelId
  const safeReason = QUIT_REASONS.some((r) => r.id === mappedReason) ? mappedReason : base.onboarding.quitReasonId

  const safeDay = clamp(parsed.day, 1, 7, 1)
  const safeScreen = ['onboarding', 'invite', 'app'].includes(parsed.screen) ? parsed.screen : 'onboarding'
  const safeTab = ['pod', 'mercy', 'recap'].includes(parsed.activeTab) ? parsed.activeTab : 'pod'

  const rawKaran = parsed.karan && typeof parsed.karan === 'object' ? parsed.karan : {}
  const safeStatus = ['pending', 'done', 'mercy', 'rescued'].includes(rawKaran.status) ? rawKaran.status : 'pending'

  const safeCheckIn =
    rawKaran.checkIn && typeof rawKaran.checkIn === 'object'
      ? {
          mood: typeof rawKaran.checkIn.mood === 'string' ? rawKaran.checkIn.mood : 'proud',
          snapCreated: Boolean(rawKaran.checkIn.snapCreated),
          snapPhotoUrl: typeof rawKaran.checkIn.snapPhotoUrl === 'string' ? rawKaran.checkIn.snapPhotoUrl : null,
          setsDone: clamp(rawKaran.checkIn.setsDone, 0, 40, 0),
          setsTotal: clamp(rawKaran.checkIn.setsTotal, 0, 40, 0),
          exercisesCount: clamp(rawKaran.checkIn.exercisesCount, 0, 10, 0),
          easierUsed: clamp(rawKaran.checkIn.easierUsed, 0, 10, 0),
          timestamp:
            typeof rawKaran.checkIn.timestamp === 'string'
              ? rawKaran.checkIn.timestamp
              : new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
        }
      : null

  const safeMercy =
    rawKaran.mercyChoice && typeof rawKaran.mercyChoice === 'object' && typeof rawKaran.mercyChoice.label === 'string'
      ? {
          id: String(rawKaran.mercyChoice.id || 'treadmill-walk'),
          label: rawKaran.mercyChoice.label,
          detail: typeof rawKaran.mercyChoice.detail === 'string' ? rawKaran.mercyChoice.detail : '5 min gentle reset',
        }
      : null

  const rawLog = parsed.dayLog && typeof parsed.dayLog === 'object' ? parsed.dayLog : {}
  const safeDayLog = {}
  Object.entries(rawLog).forEach(([k, v]) => {
    const dk = Number(k)
    if (dk >= 1 && dk <= 7 && ['hit', 'mercy', 'rescued'].includes(v)) {
      safeDayLog[dk] = v
    }
  })

  const migratedFromOldSchema = parsed.schemaVersion !== SCHEMA_VERSION

  return {
    ...base,
    schemaVersion: SCHEMA_VERSION,
    screen: safeScreen,
    activeTab: safeTab,
    onboarding: {
      levelId: safeLevel,
      quitReasonId: safeReason,
      completed: Boolean(parsed.onboarding?.completed),
    },
    day: safeDay,
    rescueTokens: clamp(parsed.rescueTokens, 0, 2, 2),
    lastRescuerId:
      typeof parsed.lastRescuerId === 'string'
        ? parsed.lastRescuerId
        : typeof parsed.lastRescueEvent?.friendId === 'string'
          ? parsed.lastRescueEvent.friendId
          : null,
    missedDayActive: Boolean(parsed.missedDayActive),
    karan: {
      status: safeStatus,
      effortPct: safeStatus === 'pending' ? 0 : clamp(rawKaran.effortPct, 0, 100, 100),
      checkIn: safeCheckIn,
      mercyChoice: safeMercy,
      rescuedBy: typeof rawKaran.rescuedBy === 'string' ? rawKaran.rescuedBy : null,
      rescueReason: typeof rawKaran.rescueReason === 'string' ? rawKaran.rescueReason : null,
    },
    friends: sanitizeFriends(parsed.friends, safeDay),
    inviteJoined: {
      priya: parsed.inviteJoined?.priya !== false,
      aarav: Boolean(parsed.inviteJoined?.aarav),
    },
    dayLog: safeDayLog,
    week2ChallengeId:
      typeof parsed.week2ChallengeId === 'string' && !migratedFromOldSchema
        ? parsed.week2ChallengeId
        : base.week2ChallengeId,
    week2Accepted: !migratedFromOldSchema && Boolean(parsed.week2Accepted),
    lastRescueEvent:
      !migratedFromOldSchema && parsed.lastRescueEvent && typeof parsed.lastRescueEvent === 'object'
        ? parsed.lastRescueEvent
        : null,
    toast: migratedFromOldSchema
      ? {
          id: Date.now(),
          message: 'Updated your saved progress to 3AM Iron Club.',
          tone: 'lime',
        }
      : null,
  }
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return createInitialState()
    const parsed = JSON.parse(raw)
    return migrateState(parsed)
  } catch {
    return createInitialState()
  }
}

function applyDayCopy(friends, day) {
  const copy = DAY_SNAP_COPY[day] || DAY_SNAP_COPY[1]
  return friends.map((f) => {
    const c = copy[f.id]
    if (!c) return f
    const suffix = f.bonusSets > 0 ? ` (+${f.bonusSets} bonus set${f.bonusSets > 1 ? 's' : ''})` : ''
    return {
      ...f,
      activity: `${c.activity}${suffix}`,
      caption: c.caption,
      snapTime: c.snapTime,
    }
  })
}

export function useTetherState() {
  const [state, setState] = useState(loadState)

  useEffect(() => {
    try {
      const toPersist = { ...state, toast: null, schemaVersion: SCHEMA_VERSION }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(toPersist))
    } catch {
      // Ignore storage quota errors in private browsing.
    }
  }, [state])

  useEffect(() => {
    if (!state.toast) return undefined
    const id = window.setTimeout(() => {
      setState((prev) => ({ ...prev, toast: null }))
    }, 3200)
    return () => window.clearTimeout(id)
  }, [state.toast])

  const plan = useMemo(
    () => generateRuleBasedPlan(state.onboarding.levelId, state.onboarding.quitReasonId),
    [state.onboarding.levelId, state.onboarding.quitReasonId]
  )

  const currentDayPlan = plan.days[Math.min(state.day - 1, plan.days.length - 1)] || plan.days[0]

  const ringPct = useMemo(() => {
    const total =
      (state.friends.reduce((sum, f) => sum + (f.effortPct || 0), 0) + (state.karan.effortPct || 0)) / 3
    return Math.round(total)
  }, [state.friends, state.karan.effortPct])

  const snapsBlurred = state.day === 2 && state.karan.status === 'pending'

  const recapStats = useMemo(() => {
    const mergedDays = {}
    if (state.day >= 7) {
      SIMULATED_WEEK_BASELINE.forEach((entry) => {
        mergedDays[entry.day] = entry.state
      })
    }
    Object.entries(state.dayLog).forEach(([k, val]) => {
      mergedDays[Number(k)] = val
    })

    const daysHit = Object.values(mergedDays).filter((v) => v === 'hit' || v === 'mercy' || v === 'rescued').length
    const totalClutchSaves = state.friends.reduce((sum, f) => sum + (f.clutchSaves || 0), 0)
    const baselineSaves = state.day >= 7 && totalClutchSaves === 0 ? 1 : totalClutchSaves

    const sortedFriends = [...state.friends].sort((a, b) => (b.clutchSaves || 0) - (a.clutchSaves || 0))
    const topSaver =
      sortedFriends[0] && sortedFriends[0].clutchSaves > 0
        ? sortedFriends[0].name
        : state.day >= 7
          ? 'Priya'
          : 'No saves yet'

    return {
      daysHit: Math.min(7, daysHit),
      totalPossible: 7,
      clutchSaves: baselineSaves,
      topSaver,
      startSets: plan.startSets,
      endSets: plan.endSets,
      startExercises: plan.startExercises,
      endExercises: plan.endExercises,
      mercyCount: Object.values(mergedDays).filter((v) => v === 'mercy').length,
      usesSimulatedWeekHistory: state.day >= 7 && Object.keys(state.dayLog).length < 6,
    }
  }, [state.day, state.dayLog, state.friends, plan.startSets, plan.endSets, plan.startExercises, plan.endExercises])

  const showToast = (message, tone = 'lime') => {
    setState((prev) => ({
      ...prev,
      toast: { id: Date.now(), message, tone },
    }))
  }

  const completeOnboarding = (levelId, quitReasonId, goToInvite = true) => {
    setState((prev) => ({
      ...prev,
      onboarding: { levelId, quitReasonId, completed: true },
      screen: goToInvite ? 'invite' : 'app',
      toast: {
        id: Date.now(),
        message: 'Your 7-day rule-based gym plan is ready.',
        tone: 'lime',
      },
    }))
  }

  const setInviteJoined = (friendId, joined) => {
    setState((prev) => ({
      ...prev,
      inviteJoined: { ...prev.inviteJoined, [friendId]: joined },
      toast: joined
        ? {
            id: Date.now(),
            message: `${friendId === 'aarav' ? 'Aarav' : 'Priya'} joined 3AM Iron Club (simulated).`,
            tone: 'lime',
          }
        : prev.toast,
    }))
  }

  const enterPod = () => {
    setState((prev) => ({
      ...prev,
      screen: 'app',
      activeTab: 'pod',
      inviteJoined: { priya: true, aarav: true },
    }))
  }

  const openOnboardingEdit = () => {
    setState((prev) => ({ ...prev, screen: 'onboarding' }))
  }

  const openInviteSheet = () => {
    setState((prev) => ({ ...prev, screen: 'invite' }))
  }

  const setActiveTab = (tab) => {
    setState((prev) => ({ ...prev, activeTab: tab }))
  }

  const submitWorkoutCheckIn = ({
    mood,
    snapCreated,
    snapPhotoUrl,
    setsDone,
    setsTotal,
    exercisesCount,
    easierUsed,
    exercisesDone,
  }) => {
    setState((prev) => ({
      ...prev,
      missedDayActive: false,
      karan: {
        status: 'done',
        effortPct: 100,
        checkIn: {
          mood,
          snapCreated: Boolean(snapCreated),
          snapPhotoUrl: snapPhotoUrl || null,
          setsDone,
          setsTotal,
          exercisesCount,
          easierUsed,
          exercisesDone: Array.isArray(exercisesDone) ? exercisesDone : [],
          timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
        },
        mercyChoice: null,
        rescuedBy: null,
        rescueReason: null,
      },
      dayLog: { ...prev.dayLog, [prev.day]: 'hit' },
      toast: {
        id: Date.now(),
        message:
          prev.day === 2
            ? 'Workout logged — ring hit 100% & snaps unlocked!'
            : `All ${setsDone} sets logged — ring locked at 100%!`,
        tone: 'lime',
      },
    }))
  }

  const passTheBaton = ({ reasonId, friendId }) => {
    const reason = RESCUE_REASONS.find((r) => r.id === reasonId) || RESCUE_REASONS[0]
    let didSend = false

    setState((prev) => {
      if (prev.rescueTokens <= 0) return prev
      if (prev.lastRescuerId && prev.lastRescuerId === friendId) {
        return {
          ...prev,
          toast: {
            id: Date.now(),
            message: 'Same friend cannot rescue twice in a row—pick the other buddy.',
            tone: 'coral',
          },
        }
      }
      didSend = true
      const targetFriend = prev.friends.find((f) => f.id === friendId) || prev.friends[0]
      const updatedFriends = prev.friends.map((f) => {
        if (f.id !== targetFriend.id) return f
        const nextBonus = (f.bonusSets || 0) + 1
        const baseActivity = f.activity.replace(/\s*\(\+\d+ bonus sets?\)/, '')
        return {
          ...f,
          bonusSets: nextBonus,
          clutchSaves: (f.clutchSaves || 0) + 1,
          activity: `${baseActivity} (+${nextBonus} bonus set${nextBonus > 1 ? 's' : ''})`,
        }
      })

      return {
        ...prev,
        rescueTokens: prev.rescueTokens - 1,
        lastRescuerId: targetFriend.id,
        missedDayActive: false,
        friends: updatedFriends,
        karan: {
          status: 'rescued',
          effortPct: 100,
          checkIn: null,
          mercyChoice: null,
          rescuedBy: targetFriend.id,
          rescueReason: reason.id,
        },
        dayLog: { ...prev.dayLog, [prev.day]: 'rescued' },
        lastRescueEvent: {
          friendId: targetFriend.id,
          friendName: targetFriend.name,
          reasonLabel: reason.label,
          reply: reason.friendReply,
        },
        toast: {
          id: Date.now(),
          message: `${targetFriend.name} earned Clutch Saver! 1 bonus set covered.`,
          tone: 'coral',
        },
      }
    })

    return didSend
  }

  const completeMercySave = (option) => {
    setState((prev) => ({
      ...prev,
      missedDayActive: false,
      karan: {
        status: 'mercy',
        effortPct: 100,
        checkIn: null,
        mercyChoice: option,
        rescuedBy: null,
        rescueReason: null,
      },
      dayLog: { ...prev.dayLog, [prev.day]: 'mercy' },
      toast: {
        id: Date.now(),
        message: 'Mercy Save logged at 100% — zero guilt, pod intact.',
        tone: 'coral',
      },
    }))
  }

  const toggleReaction = (friendId, reactionId) => {
    setState((prev) => ({
      ...prev,
      friends: prev.friends.map((f) => {
        if (f.id !== friendId) return f
        const active = Boolean(f.userReacted?.[reactionId])
        const currentCount = f.reactions?.[reactionId] || 0
        return {
          ...f,
          reactions: {
            ...f.reactions,
            [reactionId]: active ? Math.max(0, currentCount - 1) : currentCount + 1,
          },
          userReacted: {
            ...f.userReacted,
            [reactionId]: !active,
          },
        }
      }),
    }))
  }

  const setWeek2Challenge = (challengeId) => {
    setState((prev) => ({
      ...prev,
      week2ChallengeId: challengeId,
    }))
  }

  const acceptWeek2Challenge = () => {
    setState((prev) => ({
      ...prev,
      week2Accepted: true,
      toast: {
        id: Date.now(),
        message: 'Week 2 co-op gym challenge accepted for 3AM Iron Club.',
        tone: 'lime',
      },
    }))
  }

  const simulateMissedDay = () => {
    setState((prev) => ({
      ...prev,
      screen: 'app',
      activeTab: 'mercy',
      missedDayActive: true,
      karan: {
        status: 'pending',
        effortPct: 0,
        checkIn: null,
        mercyChoice: null,
        rescuedBy: null,
        rescueReason: null,
      },
      toast: {
        id: Date.now(),
        message: 'Missed day simulated — Mercy Mode offers 5 min stretch or walk.',
        tone: 'coral',
      },
    }))
  }

  const jumpToDay = (targetDay) => {
    setState((prev) => ({
      ...prev,
      screen: 'app',
      activeTab: targetDay === 7 ? 'recap' : 'pod',
      day: targetDay,
      missedDayActive: false,
      friends: applyDayCopy(prev.friends, targetDay),
      karan:
        targetDay === 2
          ? {
              status: 'pending',
              effortPct: 0,
              checkIn: null,
              mercyChoice: null,
              rescuedBy: null,
              rescueReason: null,
            }
          : targetDay === 7 && prev.karan.status === 'pending'
            ? {
                status: 'done',
                effortPct: 100,
                checkIn: {
                  mood: 'proud',
                  snapCreated: true,
                  snapPhotoUrl: null,
                  setsDone: plan.endSets,
                  setsTotal: plan.endSets,
                  exercisesCount: plan.endExercises,
                  easierUsed: 0,
                  timestamp: '8:20 PM',
                },
                mercyChoice: null,
                rescuedBy: null,
                rescueReason: null,
              }
            : prev.karan,
      dayLog: targetDay === 7 ? { ...prev.dayLog, 7: prev.dayLog[7] || 'hit' } : prev.dayLog,
      toast: {
        id: Date.now(),
        message:
          targetDay === 2
            ? 'Jumped to Day 2 — friends’ snaps are blurred until check-in.'
            : 'Jumped to Day 7 — Recap story & Week 2 gym challenge unlocked.',
        tone: 'lime',
      },
    }))
  }

  const resetDemo = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage removal errors.
    }
    setState({
      ...createInitialState(),
      toast: {
        id: Date.now(),
        message: 'Demo reset to fresh onboarding.',
        tone: 'lime',
      },
    })
  }

  return {
    state,
    plan,
    currentDayPlan,
    ringPct,
    snapsBlurred,
    recapStats,
    showToast,
    completeOnboarding,
    setInviteJoined,
    enterPod,
    openOnboardingEdit,
    openInviteSheet,
    setActiveTab,
    submitWorkoutCheckIn,
    passTheBaton,
    completeMercySave,
    toggleReaction,
    setWeek2Challenge,
    acceptWeek2Challenge,
    simulateMissedDay,
    jumpToDay,
    resetDemo,
  }
}
