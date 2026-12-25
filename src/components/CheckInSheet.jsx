import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  AlertTriangle,
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  Upload,
} from 'lucide-react'
import { MOOD_OPTIONS } from '../data/plans'
import { BottomSheet } from './BottomSheet'

export function CheckInSheet({
  open,
  onClose,
  dayPlan,
  onSubmit,
  demoTickAllSignal = 0,
  realMode = false,
  onAskCoach,
}) {
  const exercises = dayPlan.exercises || []
  const [phase, setPhase] = useState('workout') // 'workout' | 'finish'
  const [expandedId, setExpandedId] = useState(exercises[0]?.id || null)
  const [completedSets, setCompletedSets] = useState({})
  const [easierMap, setEasierMap] = useState({})
  const [busySwapMap, setBusySwapMap] = useState({})

  // Rest timer state
  const [restSecondsLeft, setRestSecondsLeft] = useState(0)
  const [restDuration, setRestDuration] = useState(60)
  const [restRunning, setRestRunning] = useState(false)
  const [restLabel, setRestLabel] = useState('')

  // Finish step state
  const [mood, setMood] = useState('proud')
  const [snapPhase, setSnapPhase] = useState('idle') // 'idle' | 'counting' | 'done'
  const [countdown, setCountdown] = useState(3)
  const [snapPhotoUrl, setSnapPhotoUrl] = useState(null)
  const [snapFile, setSnapFile] = useState(null)
  const snapTimerRef = useRef(null)

  useEffect(() => {
    if (open) {
      setExpandedId(exercises[0]?.id || null)
    } else {
      window.clearInterval(snapTimerRef.current)
      setRestRunning(false)
    }
    return () => {
      window.clearInterval(snapTimerRef.current)
    }
  }, [open, dayPlan.day])

  useEffect(() => {
    if (!demoTickAllSignal) return
    const all = {}
    exercises.forEach((ex) => {
      all[ex.id] = Array(ex.sets).fill(true)
    })
    setPhase('workout')
    setCompletedSets(all)
    setRestRunning(false)
    setRestSecondsLeft(0)
  }, [demoTickAllSignal])

  useEffect(() => {
    if (!restRunning || restSecondsLeft <= 0) return undefined
    const id = window.setInterval(() => {
      setRestSecondsLeft((prev) => {
        if (prev <= 1) {
          setRestRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [restRunning, restSecondsLeft])

  const totalSets = useMemo(() => exercises.reduce((sum, ex) => sum + ex.sets, 0), [exercises])
  const setsDone = useMemo(
    () =>
      exercises.reduce((sum, ex) => {
        const list = completedSets[ex.id] || []
        return sum + list.filter(Boolean).length
      }, 0),
    [exercises, completedSets]
  )
  const easierUsedCount = Object.values(easierMap).filter(Boolean).length
  const progressPct = totalSets > 0 ? Math.round((setsDone / totalSets) * 100) : 0

  const startRest = (seconds, label) => {
    setRestDuration(seconds)
    setRestSecondsLeft(seconds)
    setRestLabel(label)
    setRestRunning(true)
  }

  const toggleSet = (exercise, setIndex) => {
    const prevList = completedSets[exercise.id] || Array(exercise.sets).fill(false)
    const nextList = [...prevList]
    const nextValue = !nextList[setIndex]
    nextList[setIndex] = nextValue

    setCompletedSets((prev) => ({
      ...prev,
      [exercise.id]: nextList,
    }))

    if (nextValue) {
      const doneInExercise = nextList.filter(Boolean).length
      const label =
        doneInExercise >= exercise.sets
          ? `Done ${exercise.name} · rest before next station`
          : `Set ${doneInExercise} done · breathe & reset`
      startRest(exercise.restSeconds || 45, label)
    }
  }

  const toggleEasier = (exerciseId) => {
    setEasierMap((prev) => ({
      ...prev,
      [exerciseId]: !prev[exerciseId],
    }))
    setBusySwapMap((prev) => ({
      ...prev,
      [exerciseId]: false,
    }))
  }

  const toggleBusySwap = (exerciseId) => {
    setBusySwapMap((prev) => ({
      ...prev,
      [exerciseId]: !prev[exerciseId],
    }))
    setEasierMap((prev) => ({
      ...prev,
      [exerciseId]: false,
    }))
  }

  const startSimulatedSnap = () => {
    if (snapPhase === 'counting') return
    setSnapPhase('counting')
    setCountdown(3)
    setSnapPhotoUrl(null)
    let remaining = 3
    snapTimerRef.current = window.setInterval(() => {
      remaining -= 1
      if (remaining <= 0) {
        window.clearInterval(snapTimerRef.current)
        setSnapPhase('done')
      } else {
        setCountdown(remaining)
      }
    }, 850)
  }

  const handleFileUpload = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    setSnapFile(file)
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSnapPhotoUrl(reader.result)
        setSnapPhase('done')
      }
    }
    reader.readAsDataURL(file)
  }

  const resetLocal = () => {
    setPhase('workout')
    setCompletedSets({})
    setEasierMap({})
    setBusySwapMap({})
    setRestRunning(false)
    setRestSecondsLeft(0)
    setSnapPhase('idle')
    setCountdown(3)
    setSnapPhotoUrl(null)
    setSnapFile(null)
    setMood('proud')
  }

  const handleSubmit = () => {
    const exercisesDone = exercises.map((ex) => {
      const doneForEx = (completedSets[ex.id] || []).filter(Boolean).length
      const usingBusy = Boolean(busySwapMap[ex.id]) && ex.busySwap
      const usingEasier = Boolean(easierMap[ex.id]) && ex.easier
      return {
        originalId: ex.id,
        name: usingBusy ? ex.busySwap.name : usingEasier ? ex.easier.name : ex.name,
        variant: usingBusy ? 'busy-swap' : usingEasier ? 'easier' : 'standard',
        setsDone: doneForEx,
      }
    }).filter((item) => item.setsDone > 0)

    onSubmit({
      mood,
      snapCreated: snapPhase === 'done' || Boolean(snapPhotoUrl),
      snapPhotoUrl,
      snapFile,
      setsDone: Math.max(setsDone, 1),
      setsTotal: totalSets,
      exercisesCount: exercises.length,
      easierUsed: easierUsedCount,
      exercisesDone,
    })
    resetLocal()
    onClose()
  }

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={phase === 'workout' ? `Guided Workout · Day ${dayPlan.day}` : 'Finish & Log Gym Check-In'}
      subtitle={
        phase === 'workout'
          ? `${dayPlan.title} · ${exercises.length} beginner moves · no weights compared`
          : `${setsDone}/${totalSets} sets ticked · mood + optional gym snap`
      }
      accent="lime"
    >
      <div className="space-y-4">
        <div className="rounded-2xl bg-[#0A0D0B] border border-[rgba(255,255,255,0.08)] p-3">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="font-semibold text-[#F4F6F4] tabular-nums">
              {setsDone} of {totalSets} sets ticked
            </span>
            <span className="font-bold text-[#A3FF12] tabular-nums">{progressPct}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#181F1A] overflow-hidden">
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ type: 'spring', stiffness: 220, damping: 26 }}
              className="h-full rounded-full bg-[#A3FF12]"
            />
          </div>
        </div>

        <AnimatePresence>
          {restSecondsLeft > 0 && (
            <motion.div
              key="rest-timer"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="rounded-2xl border border-[rgba(163,255,18,0.38)] bg-[rgba(163,255,18,0.10)] p-3"
              role="timer"
              aria-live="polite"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Timer className="h-4 w-4 text-[#A3FF12] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#A3FF12] uppercase tracking-[0.12em]">Rest timer</p>
                    <p className="text-[11px] text-[#F4F6F4] truncate">{restLabel}</p>
                  </div>
                </div>
                <span className="text-2xl font-extrabold text-[#F4F6F4] tabular-nums shrink-0">
                  {restSecondsLeft}s
                </span>
              </div>

              <div className="mt-2 h-1.5 w-full rounded-full bg-[#0A0D0B]/70 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#A3FF12] transition-all duration-300"
                  style={{ width: `${Math.min(100, (restSecondsLeft / restDuration) * 100)}%` }}
                />
              </div>

              <div className="mt-2.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRestRunning((r) => !r)}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#0A0D0B] px-2.5 py-1.5 text-[11px] font-bold text-[#F4F6F4] cursor-pointer"
                >
                  {restRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  {restRunning ? 'Pause' : 'Resume'}
                </button>
                <button
                  type="button"
                  onClick={() => setRestSecondsLeft((s) => s + 15)}
                  className="rounded-xl bg-[#0A0D0B] px-2.5 py-1.5 text-[11px] font-bold text-[#A3FF12] cursor-pointer"
                >
                  +15s
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRestRunning(false)
                    setRestSecondsLeft(0)
                  }}
                  className="ml-auto inline-flex items-center gap-1 rounded-xl bg-[#0A0D0B] px-2.5 py-1.5 text-[11px] font-semibold text-[#9CA3AF] hover:text-[#F4F6F4] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Skip
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {phase === 'workout' ? (
          <>
            <div className="space-y-2.5">
              {exercises.map((ex, exIdx) => {
                const isOpen = expandedId === ex.id
                const usingEasier = Boolean(easierMap[ex.id])
                const usingBusy = Boolean(busySwapMap[ex.id]) && Boolean(ex.busySwap)
                const setList = completedSets[ex.id] || Array(ex.sets).fill(false)
                const doneCount = setList.filter(Boolean).length
                const allDone = doneCount === ex.sets
                const activeTitle = usingBusy ? ex.busySwap.name : usingEasier ? ex.easier.name : ex.name
                const activeReps = usingBusy ? ex.busySwap.reps : usingEasier ? ex.easier.reps : ex.reps
                const activeStation = usingBusy ? ex.busySwap.equipment : ex.station

                return (
                  <article
                    key={ex.id}
                    className="rounded-2xl border bg-[#0A0D0B] overflow-hidden transition-colors"
                    style={{
                      borderColor: allDone ? 'rgba(163,255,18,0.4)' : 'rgba(255,255,255,0.08)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : ex.id)}
                      className="w-full flex items-center justify-between gap-2 p-3.5 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-5 w-5 rounded-md flex items-center justify-center text-[10px] font-extrabold shrink-0"
                            style={{
                              backgroundColor: allDone ? '#A3FF12' : '#181F1A',
                              color: allDone ? '#0A0D0B' : '#A3FF12',
                            }}
                          >
                            {allDone ? <Check className="h-3 w-3 stroke-[3]" /> : exIdx + 1}
                          </span>
                          <p className="text-sm font-bold text-[#F4F6F4] truncate">{activeTitle}</p>
                        </div>
                        <p className="text-[11px] text-[#9CA3AF] mt-1 pl-7">
                          {ex.sets} × {activeReps} · {activeStation}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[11px] font-bold text-[#A3FF12] tabular-nums">
                          {doneCount}/{ex.sets}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 text-[#9CA3AF]" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-[#9CA3AF]" />
                        )}
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-3.5 pb-3.5 pt-1 border-t border-[rgba(255,255,255,0.06)] space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF]">
                                {usingBusy ? 'Different equipment swap' : usingEasier ? 'Easier swap active' : 'Simple steps'}
                              </span>
                              <div className="flex items-center gap-1.5">
                                {ex.busySwap && (
                                  <button
                                    type="button"
                                    onClick={() => toggleBusySwap(ex.id)}
                                    className="rounded-full px-2.5 py-1 text-[10px] font-bold border transition-colors cursor-pointer"
                                    style={{
                                      backgroundColor: usingBusy ? 'rgba(163,255,18,0.16)' : '#181F1A',
                                      borderColor: usingBusy ? '#A3FF12' : 'rgba(255,255,255,0.12)',
                                      color: usingBusy ? '#A3FF12' : '#F4F6F4',
                                    }}
                                  >
                                    {usingBusy ? 'Reset move' : 'Machine busy?'}
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => toggleEasier(ex.id)}
                                  className="rounded-full px-2.5 py-1 text-[10px] font-bold border transition-colors cursor-pointer"
                                  style={{
                                    backgroundColor: usingEasier ? 'rgba(255,107,53,0.16)' : '#181F1A',
                                    borderColor: usingEasier ? '#FF6B35' : 'rgba(255,255,255,0.12)',
                                    color: usingEasier ? '#FF6B35' : '#F4F6F4',
                                  }}
                                >
                                  {usingEasier ? 'Standard' : 'Easier option'}
                                </button>
                                {onAskCoach && (
                                  <button
                                    type="button"
                                    onClick={() => onAskCoach(activeTitle)}
                                    className="rounded-full px-2.5 py-1 text-[10px] font-bold border border-[rgba(163,255,18,0.3)] bg-[rgba(163,255,18,0.08)] text-[#A3FF12] cursor-pointer"
                                  >
                                    Ask AI
                                  </button>
                                )}
                              </div>
                            </div>

                            {usingBusy ? (
                              <p className="text-xs text-[#F4F6F4] leading-relaxed rounded-xl bg-[#131814] border border-[rgba(163,255,18,0.32)] p-2.5">
                                <strong className="text-[#A3FF12]">{ex.busySwap.equipment}:</strong> {ex.busySwap.tip}
                              </p>
                            ) : usingEasier ? (
                              <p className="text-xs text-[#F4F6F4] leading-relaxed rounded-xl bg-[#131814] border border-[rgba(255,107,53,0.28)] p-2.5">
                                {ex.easier.tip}
                              </p>
                            ) : (
                              <ol className="space-y-1.5 text-xs text-[#F4F6F4] leading-relaxed list-decimal list-inside">
                                {ex.steps.map((step, i) => (
                                  <li key={i} className="text-[#D1D5DB]">
                                    {step}
                                  </li>
                                ))}
                              </ol>
                            )}

                            <div className="rounded-xl border border-[rgba(255,107,53,0.28)] bg-[rgba(255,107,53,0.08)] px-3 py-2 flex items-start gap-2">
                              <AlertTriangle className="h-3.5 w-3.5 text-[#FF6B35] mt-0.5 shrink-0" />
                              <p className="text-[11px] text-[#F4F6F4] leading-snug">
                                <strong className="text-[#FF6B35]">Common mistake:</strong> {ex.mistake}
                              </p>
                            </div>

                            <div>
                              <div className="flex items-center justify-between mb-1.5">
                                <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF]">
                                  Tick each set
                                </span>
                                <span className="text-[10px] text-[#9CA3AF]">Rest timer: {ex.restSeconds}s</span>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {Array.from({ length: ex.sets }).map((_, setIdx) => {
                                  const checked = Boolean(setList[setIdx])
                                  return (
                                    <motion.button
                                      key={setIdx}
                                      type="button"
                                      whileTap={{ scale: 0.93 }}
                                      onClick={() => toggleSet(ex, setIdx)}
                                      aria-pressed={checked}
                                      className="min-h-[40px] flex-1 min-w-[82px] rounded-xl px-3 flex items-center justify-center gap-1.5 text-xs font-bold border transition-colors cursor-pointer"
                                      style={{
                                        backgroundColor: checked ? '#A3FF12' : '#131814',
                                        borderColor: checked ? '#A3FF12' : 'rgba(255,255,255,0.12)',
                                        color: checked ? '#0A0D0B' : '#F4F6F4',
                                      }}
                                    >
                                      {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                                      Set {setIdx + 1}
                                    </motion.button>
                                  )
                                })}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                )
              })}
            </div>

            <div className="flex items-center justify-between gap-2 text-[11px] text-[#9CA3AF] px-0.5">
              <span>Use a light, comfortable weight. No medical claims.</span>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              disabled={setsDone === 0}
              onClick={() => setPhase('finish')}
              className="btn-lime w-full min-h-[52px] rounded-2xl flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              {setsDone === 0
                ? 'Tick at least 1 set to continue'
                : `Continue to mood & gym snap (${setsDone}/${totalSets})`}
            </motion.button>
          </>
        ) : (
          <div className="space-y-4">
            <section>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F4F6F4] mb-2">
                1. How did that session feel?
              </p>
              <div className="grid grid-cols-5 gap-2">
                {MOOD_OPTIONS.map((item) => {
                  const active = mood === item.id
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => setMood(item.id)}
                      aria-pressed={active}
                      title={item.label}
                      className="rounded-2xl py-2.5 flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors"
                      style={{
                        backgroundColor: active ? 'rgba(163,255,18,0.14)' : '#0A0D0B',
                        border: active ? '1px solid #A3FF12' : '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      <span className="text-xl leading-none">{item.emoji}</span>
                      <span className="text-[9px] font-semibold text-[#9CA3AF] truncate max-w-full px-1">
                        {item.label.split(' ')[0]}
                      </span>
                    </motion.button>
                  )
                })}
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F4F6F4]">
                  2. Optional gym snap
                </p>
                <span className="text-[10px] text-[#9CA3AF]">Simulated or upload</span>
              </div>

              <div className="rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[#0A0D0B] p-4 min-h-[120px] flex flex-col items-center justify-center text-center">
                {snapPhotoUrl ? (
                  <div className="relative w-full">
                    <img
                      src={snapPhotoUrl}
                      alt="Uploaded gym snap"
                      className="h-32 w-full object-cover rounded-xl"
                    />
                    <span className="absolute top-2 left-2 rounded-full bg-[#0A0D0B]/85 px-2.5 py-1 text-[10px] font-bold text-[#A3FF12]">
                      Gym snap attached
                    </span>
                  </div>
                ) : snapPhase === 'counting' ? (
                  <motion.div
                    key={countdown}
                    initial={{ scale: 0.7, opacity: 0.4 }}
                    animate={{ scale: 1, opacity: 1 }}
                  >
                    <span className="text-5xl font-extrabold text-[#A3FF12] tabular-nums">{countdown}</span>
                    <p className="text-xs text-[#9CA3AF] mt-1">Snapping post-set proof…</p>
                  </motion.div>
                ) : snapPhase === 'done' ? (
                  <div className="w-full rounded-xl bg-gradient-to-br from-[#182616] via-[#131814] to-[#261914] border border-[rgba(163,255,18,0.28)] p-4 flex items-center justify-between">
                    <div className="text-left">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#A3FF12] uppercase tracking-[0.12em]">
                        <Check className="h-3 w-3" /> Simulated gym snap saved
                      </span>
                      <p className="text-sm font-bold text-[#F4F6F4] mt-1">{dayPlan.title}</p>
                      <p className="text-[11px] text-[#9CA3AF]">
                        {setsDone}/{totalSets} sets · 100% of own plan
                      </p>
                    </div>
                    <span className="text-3xl">🏋️</span>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    {!realMode && (
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={startSimulatedSnap}
                        className="btn-lime rounded-2xl px-4 py-2.5 text-xs inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Camera className="h-4 w-4" />
                        Take 3-sec gym snap
                      </motion.button>
                    )}
                    <label className="btn-surface rounded-2xl px-3.5 py-2.5 text-xs inline-flex items-center gap-1.5 cursor-pointer">
                      <Upload className="h-3.5 w-3.5 text-[#A3FF12]" />
                      {realMode ? 'Add gym photo (auto-compressed ≤200 KB)' : 'Upload photo'}
                      <input
                        type="file"
                        accept="image/*"
                        capture={realMode ? 'environment' : undefined}
                        className="sr-only"
                        onChange={handleFileUpload}
                      />
                    </label>
                  </div>
                )}
              </div>
            </section>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPhase('workout')}
                className="btn-surface min-h-[52px] rounded-2xl text-xs cursor-pointer"
              >
                Back
              </button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={handleSubmit}
                className="btn-lime col-span-2 min-h-[52px] rounded-2xl flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                Log workout & hit 100%
              </motion.button>
            </div>
          </div>
        )}
      </div>
    </BottomSheet>
  )
}
