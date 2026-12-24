import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Camera, Check, Mic, Sparkles, Upload, Utensils } from 'lucide-react'
import { HOME_FOOD_SAMPLES, MOOD_OPTIONS } from '../data/plans'
import { BottomSheet } from './BottomSheet'

export function CheckInSheet({ open, onClose, dayPlan, onSubmit }) {
  const [snapPhase, setSnapPhase] = useState('idle') // 'idle' | 'counting' | 'done'
  const [countdown, setCountdown] = useState(3)
  const [snapPhotoUrl, setSnapPhotoUrl] = useState(null)
  const [mood, setMood] = useState('proud')
  const [voicePhase, setVoicePhase] = useState('idle') // 'idle' | 'recording' | 'done'
  const [voiceNote, setVoiceNote] = useState(null)
  const [selectedFood, setSelectedFood] = useState(null)
  const [foodPhotoUrl, setFoodPhotoUrl] = useState(null)
  const timerRef = useRef(null)
  const voiceTimerRef = useRef(null)

  useEffect(() => {
    if (!open) {
      window.clearInterval(timerRef.current)
      window.clearTimeout(voiceTimerRef.current)
    }
    return () => {
      window.clearInterval(timerRef.current)
      window.clearTimeout(voiceTimerRef.current)
    }
  }, [open])

  const startSimulatedSnap = () => {
    if (snapPhase === 'counting') return
    setSnapPhase('counting')
    setCountdown(3)
    setSnapPhotoUrl(null)
    let remaining = 3
    timerRef.current = window.setInterval(() => {
      remaining -= 1
      if (remaining <= 0) {
        window.clearInterval(timerRef.current)
        setSnapPhase('done')
      } else {
        setCountdown(remaining)
      }
    }, 850)
  }

  const startVoiceNote = () => {
    if (voicePhase === 'recording') return
    setVoicePhase('recording')
    voiceTimerRef.current = window.setTimeout(() => {
      setVoicePhase('done')
      setVoiceNote(`0:04 · "Did my ${dayPlan.minutes}m ${dayPlan.title.toLowerCase()}. Feels good!"`)
    }, 1500)
  }

  const handleFileUpload = (event, setter) => {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') setter(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = () => {
    onSubmit({
      mood,
      voiceNote,
      foodSample: selectedFood,
      foodPhotoUrl,
      snapCreated: snapPhase === 'done' || Boolean(snapPhotoUrl),
      snapPhotoUrl,
    })
    setSnapPhase('idle')
    setCountdown(3)
    setVoicePhase('idle')
    setVoiceNote(null)
    setSelectedFood(null)
    setFoodPhotoUrl(null)
    setSnapPhotoUrl(null)
    onClose()
  }

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Daily Check-In"
      subtitle={`Today’s goal: ${dayPlan.minutes} min · ${dayPlan.title}`}
      accent="lime"
    >
      <div className="space-y-5">
        <section>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F4F6F4]">1. 3-second snap</p>
            <span className="text-[10px] text-[#9CA3AF]">Simulated camera or upload</span>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[#0A0D0B] p-4 min-h-[126px] flex flex-col items-center justify-center text-center">
            {snapPhotoUrl ? (
              <div className="relative w-full">
                <img
                  src={snapPhotoUrl}
                  alt="Uploaded check-in snap"
                  className="h-32 w-full object-cover rounded-xl"
                />
                <span className="absolute top-2 left-2 rounded-full bg-[#0A0D0B]/85 px-2.5 py-1 text-[10px] font-bold text-[#A3FF12]">
                  Photo attached
                </span>
              </div>
            ) : snapPhase === 'counting' ? (
              <motion.div
                key={countdown}
                initial={{ scale: 0.7, opacity: 0.4 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center"
              >
                <span className="text-5xl font-extrabold text-[#A3FF12] tabular-nums">{countdown}</span>
                <p className="text-xs text-[#9CA3AF] mt-1">Capturing your post-move vibe…</p>
              </motion.div>
            ) : snapPhase === 'done' ? (
              <div className="w-full rounded-xl bg-gradient-to-br from-[#182616] via-[#131814] to-[#261914] border border-[rgba(163,255,18,0.28)] p-4 flex items-center justify-between">
                <div className="text-left">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#A3FF12] uppercase tracking-[0.12em]">
                    <Check className="h-3 w-3" /> Simulated snap saved
                  </span>
                  <p className="text-sm font-bold text-[#F4F6F4] mt-1">{dayPlan.title}</p>
                  <p className="text-[11px] text-[#9CA3AF]">{dayPlan.minutes} min · personal 100% effort</p>
                </div>
                <span className="text-3xl">👟</span>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={startSimulatedSnap}
                  className="btn-lime rounded-2xl px-4 py-2.5 text-xs inline-flex items-center gap-2 cursor-pointer"
                >
                  <Camera className="h-4 w-4" />
                  Take 3-sec snap
                </motion.button>
                <label className="btn-surface rounded-2xl px-3.5 py-2.5 text-xs inline-flex items-center gap-1.5 cursor-pointer">
                  <Upload className="h-3.5 w-3.5 text-[#A3FF12]" />
                  Upload photo
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => {
                      handleFileUpload(e, setSnapPhotoUrl)
                      setSnapPhase('done')
                    }}
                  />
                </label>
              </div>
            )}
          </div>
        </section>

        <section>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F4F6F4] mb-2">2. Mood check</p>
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
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F4F6F4]">3. Voice note (optional)</p>
            <span className="text-[10px] text-[#9CA3AF]">Simulated clip</span>
          </div>

          <button
            type="button"
            onClick={startVoiceNote}
            className="w-full flex items-center justify-between gap-3 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[#0A0D0B] px-4 py-3 text-left hover:border-[rgba(255,255,255,0.16)] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="h-9 w-9 rounded-full flex items-center justify-center shrink-0"
                style={{
                  backgroundColor:
                    voicePhase === 'recording'
                      ? '#FF6B35'
                      : voicePhase === 'done'
                        ? 'rgba(163,255,18,0.16)'
                        : '#181F1A',
                  color: voicePhase === 'recording' ? '#0A0D0B' : voicePhase === 'done' ? '#A3FF12' : '#F4F6F4',
                }}
              >
                <Mic className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                {voicePhase === 'recording' ? (
                  <p className="text-xs font-bold text-[#FF6B35]">Recording simulated clip…</p>
                ) : voiceNote ? (
                  <p className="text-xs font-semibold text-[#F4F6F4] truncate">{voiceNote}</p>
                ) : (
                  <p className="text-xs font-semibold text-[#9CA3AF]">Tap to add a quick 4-sec pod voice note</p>
                )}
              </div>
            </div>
            {voicePhase === 'recording' && (
              <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
                {[12, 20, 14, 18].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{ scaleY: [0.4, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
                    className="w-1 rounded-full bg-[#FF6B35]"
                    style={{ height: h }}
                  />
                ))}
              </div>
            )}
          </button>
        </section>

        <section>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F4F6F4] inline-flex items-center gap-1.5">
              <Utensils className="h-3.5 w-3.5 text-[#A3FF12]" />
              4. Home food (optional)
            </p>
            <span className="text-[10px] font-semibold text-[#A3FF12]">No calorie math</span>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {HOME_FOOD_SAMPLES.map((food) => {
              const active = selectedFood?.id === food.id
              return (
                <button
                  key={food.id}
                  type="button"
                  onClick={() => {
                    setSelectedFood(active ? null : food)
                    setFoodPhotoUrl(null)
                  }}
                  aria-pressed={active}
                  className="flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'rgba(163,255,18,0.10)' : '#0A0D0B',
                    border: active ? '1px solid #A3FF12' : '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-lg">{food.icon}</span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#F4F6F4] truncate">{food.label}</p>
                      <p className="text-[10px] text-[#9CA3AF] truncate">{food.note}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-[#9CA3AF] shrink-0">Sample</span>
                </button>
              )
            })}

            <label className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-[rgba(255,255,255,0.16)] bg-[#0A0D0B] py-2.5 text-xs font-semibold text-[#9CA3AF] hover:text-[#F4F6F4] cursor-pointer">
              <Upload className="h-3.5 w-3.5" />
              {foodPhotoUrl ? 'Custom home-food photo ready' : 'Or upload your real plate photo'}
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  handleFileUpload(e, setFoodPhotoUrl)
                  setSelectedFood({ id: 'custom', label: 'My home-food photo', note: 'Logged with zero calorie math' })
                }}
              />
            </label>
          </div>
        </section>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={handleSubmit}
          className="btn-lime w-full min-h-[52px] rounded-2xl flex items-center justify-center gap-2 text-sm cursor-pointer"
        >
          <Sparkles className="h-4 w-4" />
          Lock in check-in & hit 100%
        </motion.button>
      </div>
    </BottomSheet>
  )
}
