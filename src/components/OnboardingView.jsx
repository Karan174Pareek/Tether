import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Check, Info, Sparkles } from 'lucide-react'
import { generateRuleBasedPlan, QUIT_REASONS, STARTING_LEVELS } from '../data/plans'
import { POD_META } from '../data/podSeed'

export function OnboardingView({
  initialLevelId,
  initialQuitReasonId,
  onComplete,
  submitLabel = 'Lock my gym plan & invite pod',
}) {
  const [levelId, setLevelId] = useState(initialLevelId || 'never')
  const [quitReasonId, setQuitReasonId] = useState(initialQuitReasonId || 'unsure')

  const previewPlan = useMemo(() => generateRuleBasedPlan(levelId, quitReasonId), [levelId, quitReasonId])

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto phone-scroll px-5 pt-6 md:pt-4 pb-6">
        <div className="flex items-center justify-between gap-2 mb-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A3FF12]">Tether</p>
            <p className="text-xs text-[#9CA3AF] mt-0.5">{POD_META.tagline}</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-[rgba(255,255,255,0.08)] bg-[#131814] px-2.5 py-1 text-[10px] font-semibold text-[#9CA3AF]">
            <Info className="h-3 w-3 text-[#A3FF12]" />
            Rule-based plan
          </span>
        </div>

        <h1 className="text-[26px] font-extrabold tracking-tight text-[#F4F6F4] leading-[1.12]">
          No wandering. Your first 7 gym days, mapped out.
        </h1>
        <p className="text-sm text-[#9CA3AF] mt-2 leading-relaxed">
          Two quick picks build a calm, guided gym plan for <span className="text-[#F4F6F4] font-semibold">{POD_META.name}</span>.
          No weights compared. No calories tracked.
        </p>

        <section className="mt-6" aria-labelledby="q1-heading">
          <p id="q1-heading" className="text-xs font-bold uppercase tracking-[0.14em] text-[#F4F6F4] mb-2.5">
            1. How familiar is the gym?
          </p>
          <div className="space-y-2">
            {STARTING_LEVELS.map((option) => {
              const selected = levelId === option.id
              return (
                <motion.button
                  key={option.id}
                  type="button"
                  whileTap={{ scale: 0.985 }}
                  onClick={() => setLevelId(option.id)}
                  aria-pressed={selected}
                  className="w-full flex items-center justify-between gap-3 rounded-2xl p-3.5 text-left transition-colors cursor-pointer"
                  style={{
                    backgroundColor: selected ? 'rgba(163,255,18,0.10)' : '#131814',
                    border: selected ? '1px solid #A3FF12' : '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#F4F6F4]">{option.label}</p>
                    <p className="text-xs text-[#9CA3AF] mt-0.5">{option.hint}</p>
                  </div>
                  <div
                    className="h-6 w-6 rounded-full flex items-center justify-center shrink-0 transition-colors"
                    style={{
                      backgroundColor: selected ? '#A3FF12' : 'rgba(255,255,255,0.06)',
                      color: '#0A0D0B',
                    }}
                  >
                    {selected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </div>
                </motion.button>
              )
            })}
          </div>
        </section>

        <section className="mt-6" aria-labelledby="q2-heading">
          <p id="q2-heading" className="text-xs font-bold uppercase tracking-[0.14em] text-[#F4F6F4] mb-2.5">
            2. What usually makes you quit?
          </p>
          <div className="grid grid-cols-1 gap-2">
            {QUIT_REASONS.map((option) => {
              const selected = quitReasonId === option.id
              return (
                <motion.button
                  key={option.id}
                  type="button"
                  whileTap={{ scale: 0.985 }}
                  onClick={() => setQuitReasonId(option.id)}
                  aria-pressed={selected}
                  className="w-full flex items-center justify-between gap-3 rounded-2xl p-3.5 text-left transition-colors cursor-pointer"
                  style={{
                    backgroundColor: selected ? 'rgba(255,107,53,0.12)' : '#131814',
                    border: selected ? '1px solid #FF6B35' : '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#F4F6F4]">{option.label}</p>
                    <p className="text-xs text-[#9CA3AF] mt-0.5">{option.hint}</p>
                  </div>
                  <div
                    className="h-6 w-6 rounded-full flex items-center justify-center shrink-0 transition-colors"
                    style={{
                      backgroundColor: selected ? '#FF6B35' : 'rgba(255,255,255,0.06)',
                      color: '#0A0D0B',
                    }}
                  >
                    {selected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </div>
                </motion.button>
              )
            })}
          </div>
        </section>

        <motion.section
          key={previewPlan.id}
          initial={{ opacity: 0.65, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          aria-live="polite"
          className="mt-6 rounded-3xl border border-[rgba(255,255,255,0.10)] bg-[#131814] p-4"
        >
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#A3FF12]">
                <Sparkles className="h-3 w-3" />
                Live 7-Day Gym Preview (Rule-based)
              </p>
              <h2 className="text-base font-bold text-[#F4F6F4] mt-1">{previewPlan.planName}</h2>
            </div>
            <span className="rounded-full bg-[#181F1A] border border-[rgba(255,255,255,0.08)] px-2.5 py-1 text-[11px] font-bold text-[#F4F6F4] tabular-nums shrink-0">
              {previewPlan.startSets} → {previewPlan.endSets} sets
            </span>
          </div>

          <p className="text-xs text-[#9CA3AF] leading-relaxed mb-3">{previewPlan.summary}</p>

          <div className="space-y-1.5">
            {previewPlan.days.map((d) => (
              <div
                key={d.day}
                className="flex items-center justify-between gap-3 rounded-xl bg-[#0A0D0B] border border-[rgba(255,255,255,0.06)] px-3 py-2"
              >
                <div className="min-w-0 flex items-center gap-2.5">
                  <span className="text-[11px] font-bold text-[#A3FF12] tabular-nums w-7 shrink-0">D{d.day}</span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#F4F6F4] truncate">{d.title}</p>
                    <p className="text-[10px] text-[#9CA3AF] truncate">{d.note}</p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-[#F4F6F4] tabular-nums shrink-0">
                  {d.exercises.length} moves
                </span>
              </div>
            ))}
          </div>

          <p className="mt-3 text-[11px] text-[#9CA3AF] rounded-xl bg-[#181F1A] px-3 py-2 border border-[rgba(255,255,255,0.06)]">
            {previewPlan.safetyNote}
          </p>
        </motion.section>
      </div>

      <div className="shrink-0 border-t border-[rgba(255,255,255,0.08)] bg-[#0A0D0B]/95 backdrop-blur-md px-5 py-4">
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => onComplete(levelId, quitReasonId, true)}
          className="btn-lime w-full min-h-[52px] rounded-2xl flex items-center justify-center gap-2 text-sm cursor-pointer"
        >
          {submitLabel}
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </div>
    </div>
  )
}
