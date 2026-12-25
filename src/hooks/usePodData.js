import { useCallback, useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase'
import { generateRuleBasedPlan } from '../data/plans'
import { compressSnapImage } from '../utils/compressImage'
import { clearInviteQueryFromUrl, getPendingInviteCode, savePendingInviteCode } from '../utils/invite'

function computePodToday(timezone) {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone || 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
    return formatter.format(new Date())
  } catch {
    return new Date().toISOString().slice(0, 10)
  }
}

function diffDaysIso(startIso, endIso) {
  const s = new Date(`${startIso}T00:00:00Z`).getTime()
  const e = new Date(`${endIso}T00:00:00Z`).getTime()
  return Math.floor((e - s) / 86400000)
}

function getIsoWeekKey(dateIso) {
  const d = new Date(`${dateIso}T00:00:00Z`)
  const dayNum = d.getUTCDay() || 7
  d.setUTCDate(d.getUTCDate() + 4 - dayNum)
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
  const weekNo = Math.ceil(((d - yearStart) / 86400000 + 1) / 7)
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`
}

// Fetch pod members and hydrate profiles in a second query because
// pod_members.user_id references auth.users(id), not public.profiles(id).
async function fetchPodMembersWithProfiles(podId) {
  const { data: rows, error: rowsErr } = await supabase
    .from('pod_members')
    .select('user_id, role, joined_at')
    .eq('pod_id', podId)
    .order('joined_at', { ascending: true })
  if (rowsErr) return { data: null, error: rowsErr }
  const memberRows = rows || []
  if (memberRows.length === 0) return { data: [], error: null }
  const userIds = memberRows.map((r) => r.user_id)
  const { data: profs, error: profsErr } = await supabase
    .from('profiles')
    .select('id, display_name, gym_level, quit_reason')
    .in('id', userIds)
  if (profsErr) return { data: null, error: profsErr }
  const profileMap = new Map((profs || []).map((p) => [p.id, p]))
  return {
    data: memberRows.map((r) => ({
      ...r,
      profiles: profileMap.get(r.user_id) || null,
    })),
    error: null,
  }
}

export function usePodData(user) {
  const [profile, setProfile] = useState(null)
  const [pod, setPod] = useState(null)
  const [members, setMembers] = useState([])
  const [checkIns, setCheckIns] = useState([])
  const [batonRequests, setBatonRequests] = useState([])
  const [reactions, setReactions] = useState([])
  const [nudges, setNudges] = useState([])
  const [signedSnaps, setSignedSnaps] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isOffline, setIsOffline] = useState(!navigator.onLine)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message, tone = 'lime') => {
    setToast({ id: Date.now(), message, tone })
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const id = window.setTimeout(() => setToast(null), 3400)
    return () => window.clearTimeout(id)
  }, [toast])

  useEffect(() => {
    const goOnline = () => setIsOffline(false)
    const goOffline = () => setIsOffline(true)
    window.addEventListener('online', goOnline)
    window.addEventListener('offline', goOffline)
    return () => {
      window.removeEventListener('online', goOnline)
      window.removeEventListener('offline', goOffline)
    }
  }, [])

  const fetchAll = useCallback(async () => {
    if (!supabase || !user) {
      setLoading(false)
      return
    }
    setError(null)
    try {
      const { data: prof, error: profErr } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()
      if (profErr) throw profErr
      setProfile(prof)

      const { data: myMembership, error: memErr } = await supabase
        .from('pod_members')
        .select('pod_id')
        .eq('user_id', user.id)
        .maybeSingle()
      if (memErr) throw memErr

      if (!myMembership) {
        // Attempt auto-join if user arrived via ?pod=CODE
        const pendingCode = getPendingInviteCode()
        if (pendingCode) {
          const { data: joinedPod, error: joinErr } = await supabase.rpc('join_pod_by_code', {
            p_code: pendingCode,
          })
          savePendingInviteCode(null)
          clearInviteQueryFromUrl()
          if (joinErr) {
            showToast(joinErr.message || 'Could not join invited pod.', 'coral')
            setPod(null)
            setMembers([])
            setCheckIns([])
            setBatonRequests([])
            setReactions([])
            setLoading(false)
            return
          }
          if (joinedPod?.id) {
            showToast(`Joined ${joinedPod.name}!`)
            // Re-run fetch to hydrate members and check-ins cleanly.
            const { data: memRows, error: memRowsErr } = await fetchPodMembersWithProfiles(joinedPod.id)
            if (memRowsErr) throw memRowsErr
            setPod(joinedPod)
            setMembers(memRows || [])
            setCheckIns([])
            setBatonRequests([])
            setReactions([])
            setLoading(false)
            return
          }
        }

        setPod(null)
        setMembers([])
        setCheckIns([])
        setBatonRequests([])
        setReactions([])
        setLoading(false)
        return
      }

      const podId = myMembership.pod_id
      const [podRes, memRes, ciRes, brRes, rxRes, ndRes] = await Promise.all([
        supabase.from('pods').select('*').eq('id', podId).single(),
        fetchPodMembersWithProfiles(podId),
        supabase.from('check_ins').select('*').eq('pod_id', podId).order('completed_at', { ascending: false }),
        supabase.from('baton_requests').select('*').eq('pod_id', podId).order('created_at', { ascending: false }),
        supabase.from('reactions').select('*').eq('pod_id', podId),
        supabase.from('pod_nudges').select('*').eq('pod_id', podId).order('created_at', { ascending: false }),
      ])

      if (podRes.error) throw podRes.error
      if (memRes.error) throw memRes.error
      if (ciRes.error) throw ciRes.error
      if (brRes.error) throw brRes.error
      if (rxRes.error) throw rxRes.error

      setPod(podRes.data)
      setMembers(memRes.data || [])
      setCheckIns(ciRes.data || [])
      setBatonRequests(brRes.data || [])
      setReactions(rxRes.data || [])
      setNudges(ndRes.error ? [] : ndRes.data || [])
    } catch (err) {
      setError(err?.message || 'Failed to load pod data.')
    } finally {
      setLoading(false)
    }
  }, [user, showToast])

  useEffect(() => {
    setLoading(true)
    fetchAll()
  }, [fetchAll])

  // Realtime live updates (no manual refresh needed when a friend checks in!)
  useEffect(() => {
    if (!supabase || !pod?.id) return undefined
    const channel = supabase
      .channel(`pod-live-${pod.id}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'check_ins', filter: `pod_id=eq.${pod.id}` },
        () => fetchAll()
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'baton_requests', filter: `pod_id=eq.${pod.id}` },
        () => fetchAll()
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'reactions', filter: `pod_id=eq.${pod.id}` },
        () => fetchAll()
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'pod_members', filter: `pod_id=eq.${pod.id}` },
        () => fetchAll()
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'pods', filter: `id=eq.${pod.id}` },
        () => fetchAll()
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'pod_nudges', filter: `pod_id=eq.${pod.id}` },
        () => fetchAll()
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [pod?.id, fetchAll])

  const todayIso = useMemo(() => computePodToday(pod?.timezone), [pod?.timezone])
  const currentDay = useMemo(() => {
    if (!pod?.week_start_date) return 1
    const diff = diffDaysIso(pod.week_start_date, todayIso) + 1
    return Math.max(1, Math.min(7, diff))
  }, [pod?.week_start_date, todayIso])

  const weekKey = useMemo(() => getIsoWeekKey(todayIso), [todayIso])

  const yesterdayIso = useMemo(() => {
    const d = new Date(`${todayIso}T00:00:00Z`)
    d.setUTCDate(d.getUTCDate() - 1)
    return d.toISOString().slice(0, 10)
  }, [todayIso])

  const missedYesterday = useMemo(() => {
    if (!pod || !user || currentDay <= 1) return false
    const hadYesterday = checkIns.some((c) => c.user_id === user.id && c.pod_date === yesterdayIso)
    return !hadYesterday
  }, [pod, user, currentDay, checkIns, yesterdayIso])

  const todayCheckIns = useMemo(
    () => checkIns.filter((c) => c.pod_date === todayIso),
    [checkIns, todayIso]
  )

  const myTodayCheckIn = useMemo(
    () => todayCheckIns.find((c) => c.user_id === user?.id) || null,
    [todayCheckIns, user?.id]
  )

  const snapsBlurred = currentDay === 2 && !myTodayCheckIn

  // Mint short-lived signed URLs ONLY for snaps allowed to be viewed (and skip Day-2 blurred friends' snaps!)
  useEffect(() => {
    if (!supabase || !user || todayCheckIns.length === 0) return undefined
    let active = true
    const eligible = todayCheckIns.filter(
      (ci) => ci.snap_path && (ci.user_id === user.id || !snapsBlurred)
    )
    if (eligible.length === 0) return undefined

    Promise.all(
      eligible.map(async (ci) => {
        if (signedSnaps[ci.snap_path]) return [ci.snap_path, signedSnaps[ci.snap_path]]
        const { data } = await supabase.storage.from('pod-snaps').createSignedUrl(ci.snap_path, 3600)
        return [ci.snap_path, data?.signedUrl || null]
      })
    ).then((pairs) => {
      if (!active) return
      setSignedSnaps((prev) => {
        const next = { ...prev }
        pairs.forEach(([path, url]) => {
          if (url) next[path] = url
        })
        return next
      })
    })
    return () => {
      active = false
    }
  }, [todayCheckIns, user, snapsBlurred])

  const plan = useMemo(
    () => generateRuleBasedPlan(profile?.gym_level || 'never', profile?.quit_reason || 'unsure'),
    [profile?.gym_level, profile?.quit_reason]
  )

  const currentDayPlan = plan.days[Math.min(currentDay - 1, plan.days.length - 1)] || plan.days[0]

  const memberCount = members.length
  const doneCount = todayCheckIns.length
  const ringPct = memberCount > 0 ? Math.round((doneCount / memberCount) * 100) : 0

  const usedTokensThisWeek = useMemo(
    () =>
      batonRequests.filter(
        (r) =>
          r.from_user_id === user?.id &&
          r.week_key === weekKey &&
          (r.status === 'accepted' || r.status === 'completed')
      ).length,
    [batonRequests, user?.id, weekKey]
  )
  const rescueTokens = Math.max(0, 2 - usedTokensThisWeek)

  const lastRescuerId = useMemo(() => {
    const recent = batonRequests.find(
      (r) => r.from_user_id === user?.id && (r.status === 'accepted' || r.status === 'completed')
    )
    return recent?.to_user_id || null
  }, [batonRequests, user?.id])

  const incomingPendingBatons = useMemo(
    () => batonRequests.filter((r) => r.to_user_id === user?.id && r.status === 'pending'),
    [batonRequests, user?.id]
  )

  const incomingAcceptedBatons = useMemo(
    () => batonRequests.filter((r) => r.to_user_id === user?.id && r.status === 'accepted'),
    [batonRequests, user?.id]
  )

  const myOutgoingActiveBaton = useMemo(
    () =>
      batonRequests.find(
        (r) =>
          r.from_user_id === user?.id &&
          r.pod_date === todayIso &&
          (r.status === 'pending' || r.status === 'accepted')
      ) || null,
    [batonRequests, user?.id, todayIso]
  )

  const todayNudges = useMemo(
    () => nudges.filter((n) => n.pod_date === todayIso),
    [nudges, todayIso]
  )
  const incomingNudgesToday = useMemo(
    () => todayNudges.filter((n) => n.to_user_id === user?.id),
    [todayNudges, user?.id]
  )
  const nudgedFriendIdsToday = useMemo(
    () => new Set(todayNudges.filter((n) => n.from_user_id === user?.id).map((n) => n.to_user_id)),
    [todayNudges, user?.id]
  )

  const mySnaps = useMemo(
    () => checkIns.filter((c) => c.user_id === user?.id && Boolean(c.snap_path)),
    [checkIns, user?.id]
  )

  const recapStats = useMemo(() => {
    const uniqueDates = new Set(checkIns.map((c) => c.pod_date))
    const completedBatons = batonRequests.filter((r) => r.status === 'completed')
    const saveCounts = {}
    completedBatons.forEach((r) => {
      saveCounts[r.to_user_id] = (saveCounts[r.to_user_id] || 0) + 1
    })
    let topSaver = 'No saves yet'
    let topCount = 0
    Object.entries(saveCounts).forEach(([uid, count]) => {
      if (count > topCount) {
        topCount = count
        const found = members.find((m) => m.user_id === uid)
        topSaver = found?.profiles?.display_name || 'Pod friend'
      }
    })
    return {
      daysHit: Math.min(7, uniqueDates.size),
      totalPossible: 7,
      clutchSaves: completedBatons.length,
      topSaver,
      startSets: plan.startSets,
      endSets: plan.endSets,
      usesSimulatedWeekHistory: false,
    }
  }, [checkIns, batonRequests, members, plan.startSets, plan.endSets])

  // Actions
  const saveOnboarding = async (levelId, quitReasonId) => {
    const { data, error: err } = await supabase
      .from('profiles')
      .update({
        gym_level: levelId,
        quit_reason: quitReasonId,
        onboarding_completed: true,
      })
      .eq('id', user.id)
      .select()
      .single()
    if (err) throw err
    setProfile(data)
    showToast('Your 7-day rule-based gym plan is saved.')
  }

  const updateDisplayName = async (displayName) => {
    const { data, error: err } = await supabase
      .from('profiles')
      .update({ display_name: displayName })
      .eq('id', user.id)
      .select()
      .single()
    if (err) throw err
    setProfile(data)
    await fetchAll()
  }

  const createPod = async (name, timezone) => {
    const { data, error: err } = await supabase.rpc('create_pod', {
      p_name: name,
      p_timezone: timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata',
    })
    if (err) throw err
    savePendingInviteCode(null)
    clearInviteQueryFromUrl()
    showToast(`Created "${data.name}"! Share code ${data.invite_code}.`)
    await fetchAll()
    return data
  }

  const joinPodByCode = async (code) => {
    const { data, error: err } = await supabase.rpc('join_pod_by_code', {
      p_code: code.trim().toUpperCase(),
    })
    if (err) throw err
    savePendingInviteCode(null)
    clearInviteQueryFromUrl()
    showToast(`Joined "${data.name}"!`)
    await fetchAll()
    return data
  }

  const submitWorkout = async ({ mood, setsDone, setsTotal, easierUsed, exercisesDone, snapFile }) => {
    if (!pod) throw new Error('Join or create a pod first.')
    let snapPath = null
    if (snapFile) {
      const compressed = await compressSnapImage(snapFile)
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`
      const path = `${pod.id}/${user.id}/${fileName}`
      const { error: uploadErr } = await supabase.storage
        .from('pod-snaps')
        .upload(path, compressed, { contentType: 'image/jpeg', upsert: false })
      if (uploadErr) throw uploadErr
      snapPath = path
    }

    const { error: rpcErr } = await supabase.rpc('log_check_in', {
      p_pod_id: pod.id,
      p_kind: 'workout',
      p_plan_day: currentDay,
      p_mood: mood,
      p_sets_done: setsDone,
      p_sets_total: setsTotal,
      p_easier_swaps: easierUsed,
      p_snap_path: snapPath,
      p_exercises_done: exercisesDone || [],
    })
    if (rpcErr) {
      if (snapPath) await supabase.storage.from('pod-snaps').remove([snapPath])
      throw rpcErr
    }
    showToast('Workout saved live to your pod!')
    await fetchAll()
  }

  const submitMercy = async (option) => {
    if (!pod) throw new Error('Join or create a pod first.')
    const { error: rpcErr } = await supabase.rpc('log_check_in', {
      p_pod_id: pod.id,
      p_kind: 'mercy',
      p_plan_day: currentDay,
      p_mood: 'tired',
      p_mercy_option_id: option.id,
      p_mercy_label: option.label,
    })
    if (rpcErr) throw rpcErr
    showToast('Mercy Save logged — zero guilt, pod intact.', 'coral')
    await fetchAll()
  }

  const sendBatonRequest = async ({ toUserId, reasonId }) => {
    if (!pod) throw new Error('Join or create a pod first.')
    const { error: err } = await supabase.rpc('create_baton_request', {
      p_pod_id: pod.id,
      p_to_user_id: toUserId,
      p_reason: reasonId,
    })
    if (err) throw err
    showToast('Baton request sent! Token is used only if they accept.', 'coral')
    await fetchAll()
  }

  const respondBatonRequest = async (requestId, accept) => {
    const { error: err } = await supabase.rpc('respond_baton_request', {
      p_request_id: requestId,
      p_accept: accept,
    })
    if (err) throw err
    showToast(
      accept ? 'Accepted! Finish 1 bonus set to move the ring.' : 'Request declined. Token was not used.',
      accept ? 'lime' : 'coral'
    )
    await fetchAll()
  }

  const completeBonusSet = async (requestId) => {
    const { error: err } = await supabase.rpc('complete_baton_bonus_set', {
      p_request_id: requestId,
    })
    if (err) throw err
    showToast('Clutch Saver earned! Pod ring updated live.', 'lime')
    await fetchAll()
  }

  const toggleReaction = async (checkInId, emoji) => {
    if (!pod) return
    const existing = reactions.find(
      (r) => r.check_in_id === checkInId && r.user_id === user.id && r.emoji === emoji
    )
    if (existing) {
      await supabase.from('reactions').delete().eq('id', existing.id)
    } else {
      await supabase.from('reactions').insert({
        check_in_id: checkInId,
        pod_id: pod.id,
        user_id: user.id,
        emoji,
      })
    }
    await fetchAll()
  }

  const deleteSnap = async (checkInRow) => {
    if (checkInRow.snap_path) {
      await supabase.storage.from('pod-snaps').remove([checkInRow.snap_path])
    }
    const { error: err } = await supabase.rpc('clear_my_snap', {
      p_check_in_id: checkInRow.id,
    })
    if (err) throw err
    setSignedSnaps((prev) => {
      const next = { ...prev }
      delete next[checkInRow.snap_path]
      return next
    })
    await fetchAll()
  }

  const sendNudge = async ({ toUserId, presetId }) => {
    if (!pod) throw new Error('Join or create a pod first.')
    const { error: err } = await supabase.rpc('send_pod_nudge', {
      p_pod_id: pod.id,
      p_to_user_id: toUserId,
      p_preset: presetId,
    })
    if (err) throw err
    showToast('Cheer sent live to your pod mate!')
    await fetchAll()
  }

  const acceptWeek2Challenge = async (challengeId) => {
    if (!pod) return
    const { error: err } = await supabase.rpc('accept_week2_challenge', {
      p_pod_id: pod.id,
      p_challenge_id: challengeId,
    })
    if (err) throw err
    showToast('Week 2 gym challenge locked for your pod!')
    await fetchAll()
  }

  const deleteAccount = async () => {
    const paths = mySnaps.map((s) => s.snap_path).filter(Boolean)
    if (paths.length > 0) {
      await supabase.storage.from('pod-snaps').remove(paths)
    }
    const { error: err } = await supabase.rpc('delete_my_account')
    if (err) throw err
    await supabase.auth.signOut()
  }

  return {
    profile,
    pod,
    members,
    checkIns,
    todayCheckIns,
    myTodayCheckIn,
    batonRequests,
    incomingPendingBatons,
    incomingAcceptedBatons,
    myOutgoingActiveBaton,
    reactions,
    signedSnaps,
    mySnaps,
    plan,
    currentDay,
    currentDayPlan,
    todayIso,
    missedYesterday,
    snapsBlurred,
    ringPct,
    rescueTokens,
    lastRescuerId,
    recapStats,
    loading,
    error,
    isOffline,
    toast,
    showToast,
    refetch: fetchAll,
    saveOnboarding,
    updateDisplayName,
    createPod,
    joinPodByCode,
    submitWorkout,
    submitMercy,
    sendBatonRequest,
    respondBatonRequest,
    completeBonusSet,
    toggleReaction,
    sendNudge,
    incomingNudgesToday,
    nudgedFriendIdsToday,
    deleteSnap,
    acceptWeek2Challenge,
    deleteAccount,
  }
}
