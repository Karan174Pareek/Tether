import { useState } from 'react'
import { motion } from 'motion/react'
import { Check, CheckCircle2, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react'
import { MERCY_OPTIONS } from '../data/plans'

export function MercyView({ state, plan, onCompleteMercy, onSimulateMissedDay, onGoToPod, realMode = false }) {
  const [selectedId, setSelectedId] = useState(MERCY_OPTIONS[0].id)
  const selectedOption = MERCY_OPTIONS.find((o) => o.id === selectedId) || MERCY_OPTIONS[0]
  const mercyDone = state.karan.status === 'mercy'

  return (
    <div className="space-y-4 pb-6">
      <section className="rounded-3xl border border-[rgba(255,107,53,0.32)] bg-[#131814] p-5 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#FF6B35]/18 blur-2xl"
        />
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(255,107,53,0.16)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF6B35]">
          <HeartHandshake className="h-3.5 w-3.5" />
          {state.missedDayActive ? 'Mercy Mode active' : 'Zero-guilt safety net'}
        </span>

        <h1 className="text-2xl font-extrabold tracking-tight text-[#F4F6F4] mt-3 leading-tight">
          {mercyDone
            ? 'Mercy Save locked. Zero guilt.'
            : state.missedDayActive
              ? 'Missed yesterday? 5 calm minutes is enough.'
              : 'Bad days shrink the workout. They never kick you out.'}
        </h1>
        <p className="text-xs text-[#9CA3AF] mt-2 leading-relaxed">
          {mercyDone
            ? 'Your 5-minute stretch or easy treadmill walk counts honestly toward the pod ring at 100%, tagged as a Mercy Save in Recap.'
            : 'After a missed day, swap the full gym session for a 5-minute stretch or easy treadmill walk. Complete it to keep the pod ring intact and unlock blurred Day-2 snaps.'}
        </p>

        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#0A0D0B] border border-[rgba(255,255,255,0.08)] p-3.5">
          <div className="text-center pr-3 border-r border-[rgba(255,255,255,0.08)]">
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#9CA3AF]">Usual</p>
            <p className="text-lg font-extrabold text-[#9CA3AF] line-through tabular-nums">
              {plan.endSets} sets
            </p>
          </div>
          <div className="text-center pr-3 border-r border-[rgba(255,255,255,0.08)]">
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#FF6B35]">Mercy</p>
            <p className="text-2xl font-extrabold text-[#FF6B35] tabular-nums">5m</p>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-[#F4F6F4]">Stretch or easy walk</p>
            <p className="text-[11px] text-[#9CA3AF]">Tagged honestly as “Mercy Save”</p>
          </div>
        </div>
      </section>

      <section>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F4F6F4] mb-2.5 px-0.5">
          Pick your 5-min reset
        </p>
        <div className="space-y-2.5">
          {MERCY_OPTIONS.map((opt) => {
            const active = selectedId === opt.id
            return (
              <motion.button
                key={opt.id}
                type="button"
                whileTap={{ scale: 0.985 }}
                onClick={() => setSelectedId(opt.id)}
                aria-pressed={active}
                className="w-full flex items-center justify-between gap-3 rounded-2xl p-4 text-left transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'rgba(255,107,53,0.12)' : '#131814',
                  border: active ? '1px solid #FF6B35' : '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#F4F6F4]">{opt.label}</p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">{opt.detail}</p>
                </div>
                <div
                  className="h-6 w-6 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: active ? '#FF6B35' : 'rgba(255,255,255,0.06)',
                    color: '#0A0D0B',
                  }}
                >
                  {active && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                </div>
              </motion.button>
            )
          })}
        </div>
      </section>

      {mercyDone ? (
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={onGoToPod}
          className="btn-lime w-full min-h-[52px] rounded-2xl flex items-center justify-center gap-2 text-sm cursor-pointer"
        >
          <CheckCircle2 className="h-4 w-4" />
          Back to Pod Home (100%)
        </motion.button>
      ) : (
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => onCompleteMercy(selectedOption)}
          className="btn-coral w-full min-h-[52px] rounded-2xl flex items-center justify-center gap-2 text-sm cursor-pointer"
        >
          <Sparkles className="h-4 w-4" />
          Lock in 5-min Mercy Save
        </motion.button>
      )}

      {!realMode && !state.missedDayActive && !mercyDone && (
        <button
          type="button"
          onClick={onSimulateMissedDay}
          className="w-full rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[#131814] py-3 text-xs font-semibold text-[#9CA3AF] hover:text-[#F4F6F4] cursor-pointer"
        >
          Preview “missed day” nudge state
        </button>
      )}

      <div className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[#0A0D0B] p-3.5 flex items-start gap-2.5 text-[11px] text-[#9CA3AF]">
        <ShieldCheck className="h-4 w-4 text-[#A3FF12] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          Safety note: No medical claims. If you feel dizzy, injured, or unwell, rest first—your pod stays intact.
        </p>
      </div>
    </div>
  )
}
