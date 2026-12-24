import { useEffect, useMemo, useState } from 'react'
import { generateRuleBasedPlan, RESCUE_REASONS } from '../data/plans'
import { DAY_SNAP_COPY, INITIAL_FRIENDS, SIMULATED_WEEK_BASELINE } from '../data/podSeed'

const STORAGE_KEY = 'tether_pod_state_v1'

function createInitialState() {
  return {
    screen: 'onboarding', // 'onboarding' | 'invite' | 'app'
    activeTab: 'pod', // 'pod' | 'mercy' | 'recap'
    onboarding: {
      levelId: 'couch',
      quitReasonId: 'boring',
      completed: false,
    },
    day: 1,
    rescueTokens: 2,
    missedDayActive: false,
    karan: {
      status: 'pending', // 'pending' | 'done' | 'mercy' | 'rescued'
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
    week2ChallengeId: 'sunset-trio',
    week2Accepted: false,
    lastRescueEvent: null,
    toast: null,
  }
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return createInitialState()
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || !parsed.onboarding || !Array.isArray(parsed.friends)) {
      return createInitialState()
    }
    return {
      ...createInitialState(),
      ...parsed,
      toast: null,
    }
  } catch {
    return createInitialState()
  }
}

function applyDayCopy(friends, day) {
  const copy = DAY_SNAP_COPY[day] || DAY_SNAP_COPY[1]
  return friends.map((f) => {
    const c = copy[f.id]
    if (!c) return f
    return {
      ...f,
      activity: f.extraMinutes > 0 ? `${c.activity} (+${f.extraMinutes}m cover)` : c.activity,
      caption: c.caption,
      snapTime: c.snapTime,
    }
  })
}

export function useTetherState() {
  const [state, setState] = useState(loadState)

  useEffect(() => {
    try {
      const toPersist = { ...state, toast: null }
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

    const startMin = state.onboarding.levelId === 'couch' ? 5 : plan.startMinutes
    const endMin = state.onboarding.levelId === 'couch' ? 12 : plan.endMinutes

    return {
      daysHit: Math.min(7, daysHit),
      totalPossible: 7,
      clutchSaves: baselineSaves,
      topSaver,
      startMin,
      endMin,
      mercyCount: Object.values(mergedDays).filter((v) => v === 'mercy').length,
      usesSimulatedWeekHistory: state.day >= 7 && Object.keys(state.dayLog).length < 6,
    }
  }, [state.day, state.dayLog, state.friends, state.onboarding.levelId, plan.startMinutes, plan.endMinutes])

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
        message: 'Your 7-day rule-based plan is ready.',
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
            message: `${friendId === 'aarav' ? 'Aarav' : 'Priya'} joined 3AM Chai Walkers (simulated).`,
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

  const submitCheckIn = ({ mood, voiceNote, foodSample, foodPhotoUrl, snapCreated, snapPhotoUrl }) => {
    setState((prev) => ({
      ...prev,
      missedDayActive: false,
      karan: {
        status: 'done',
        effortPct: 100,
        checkIn: {
          mood,
          voiceNote: voiceNote || null,
          foodSample: foodSample || null,
          foodPhotoUrl: foodPhotoUrl || null,
          snapCreated: Boolean(snapCreated),
          snapPhotoUrl: snapPhotoUrl || null,
          timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
        },
        mercyChoice: null,
        rescuedBy: null,
        rescueReason: null,
      },
      dayLog: { ...prev.dayLog, [prev.day]: 'hit' },
      toast: {
        id: Date.now(),
        message: prev.day === 2 ? 'Ring hit 100%! Friends’ snaps unlocked.' : 'Ring hit 100%. Nobody drifts alone.',
        tone: 'lime',
      },
    }))
  }

  const passTheBaton = ({ reasonId, friendId }) => {
    const reason = RESCUE_REASONS.find((r) => r.id === reasonId) || RESCUE_REASONS[0]
    let didSend = false

    setState((prev) => {
      if (prev.rescueTokens <= 0) return prev
      didSend = true
      const targetFriend = prev.friends.find((f) => f.id === friendId) || prev.friends[0]
      const updatedFriends = prev.friends.map((f) => {
        if (f.id !== targetFriend.id) return f
        const nextExtra = (f.extraMinutes || 0) + 10
        const baseActivity = f.activity.replace(/\s*\(\+\d+m cover\)/, '')
        return {
          ...f,
          extraMinutes: nextExtra,
          clutchSaves: (f.clutchSaves || 0) + 1,
          activity: `${baseActivity} (+${nextExtra}m cover)`,
        }
      })

      return {
        ...prev,
        rescueTokens: prev.rescueTokens - 1,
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
          message: `${targetFriend.name} earned Clutch Saver! +10 min covered.`,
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
        message: 'Mercy Save locked at 100% — zero guilt, pod intact.',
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
        message: 'Week 2 co-op challenge accepted for 3AM Chai Walkers.',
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
        message: 'Missed day simulated — Mercy Mode set today to 5 min.',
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
                  voiceNote: '0:04 · "We actually made it to Day 7!"',
                  foodSample: null,
                  snapCreated: true,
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
            : 'Jumped to Day 7 — Recap story & Week 2 challenge unlocked.',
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
    submitCheckIn,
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
