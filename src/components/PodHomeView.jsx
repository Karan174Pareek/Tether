import { motion } from 'motion/react'
import {
  Award,
  CheckCircle2,
  EyeOff,
  Flame,
  HeartHandshake,
  LockOpen,
  Mic,
  Repeat2,
  Sparkles,
  Utensils,
} from 'lucide-react'
import { MOOD_OPTIONS, REACTION_OPTIONS } from '../data/plans'
import { POD_META } from '../data/podSeed'
import { EnergyRing } from './EnergyRing'

function SimulatedSnapArt({ variant }) {
  if (variant === 'sky') {
    return (
      <div className="h-24 w-full rounded-xl bg-gradient-to-br from-[#1d2e20] via-[#131814] to-[#2c1f16] border border-[rgba(255,255,255,0.06)] flex items-end justify-between p-3 relative overflow-hidden">
        <div className="absolute top-3 right-4 h-10 w-10 rounded-full bg-[#FF6B35]/35 blur-md" />
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#0A0D0B] to-transparent" />
        <span className="relative z-10 text-[10px] font-bold uppercase tracking-[0.14em] text-[#A3FF12]">
          Simulated snap
        </span>
        <span className="relative z-10 text-xl">🌆</span>
      </div>
    )
  }

  return (
    <div className="h-24 w-full rounded-xl bg-gradient-to-br from-[#281b15] via-[#131814] to-[#1a2617] border border-[rgba(255,255,255,0.06)] flex items-end justify-between p-3 relative overflow-hidden">
      <div className="absolute top-2 left-5 h-9 w-9 rounded-full bg-[#A3FF12]/25 blur-md" />
      <span className="relative z-10 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF6B35]">
        Simulated snap
      </span>
      <span className="relative z-10 text-xl">🏋️</span>
    </div>
  )
}

export function PodHomeView({
  state,
  plan,
  currentDayPlan,
  ringPct,
  snapsBlurred,
  onOpenCheckIn,
  onOpenPassBaton,
  onToggleReaction,
  onGoToMercy,
  onOpenOnboarding,
}) {
  const karanMood = MOOD_OPTIONS.find((m) => m.id === state.karan.checkIn?.mood)

  const ringMembers = [
    ...state.friends.map((f) => ({ id: f.id, name: f.name, effortPct: f.effortPct, status: f.status })),
    { id: 'karan', name: 'You', effortPct: state.karan.effortPct, status: state.karan.status },
  ]

  const isDone = state.karan.status !== 'pending'

  let nudgeText = `${POD_META.name}: Priya & Aarav hit 100%. One ${currentDayPlan.minutes}-min step locks today at 100%.`
  let nudgeTone = 'lime'
  if (state.missedDayActive && !isDone) {
    nudgeText = 'Missed yesterday? Zero guilt. Mercy Mode dropped today to 5 minutes.'
    nudgeTone = 'coral'
  } else if (snapsBlurred) {
    nudgeText = 'Day 2 unlock: check in (or take a Mercy Save) to unblur Priya & Aarav’s snaps.'
    nudgeTone = 'lime'
  } else if (state.karan.status === 'rescued' && state.lastRescueEvent) {
    nudgeText = `${state.lastRescueEvent.friendName} earned Clutch Saver: "${state.lastRescueEvent.reply}"`
    nudgeTone = 'coral'
  } else if (state.karan.status === 'mercy') {
    nudgeText = 'Mercy Save logged. You kept the pod warm without burning out.'
    nudgeTone = 'coral'
  } else if (state.karan.status === 'done') {
    nudgeText = 'Pod ring locked at 100%. Zero calories tracked, 100% effort shared.'
    nudgeTone = 'lime'
  }

  return (
    <div className="space-y-4 pb-6">
      <EnergyRing percent={ringPct} members={ringMembers} karanStatus={state.karan.status} />

      <div
        role="status"
        className="rounded-2xl border p-3.5 flex items-start gap-2.5"
        style={{
          backgroundColor: nudgeTone === 'coral' ? 'rgba(255,107,53,0.10)' : 'rgba(163,255,18,0.08)',
          borderColor: nudgeTone === 'coral' ? 'rgba(255,107,53,0.30)' : 'rgba(163,255,18,0.24)',
        }}
      >
        {nudgeTone === 'coral' ? (
          <HeartHandshake className="h-4 w-4 text-[#FF6B35] mt-0.5 shrink-0" />
        ) : (
          <Flame className="h-4 w-4 text-[#A3FF12] mt-0.5 shrink-0" />
        )}
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-[#F4F6F4] leading-relaxed">{nudgeText}</p>
          {state.missedDayActive && !isDone && (
            <button
              type="button"
              onClick={onGoToMercy}
              className="mt-1.5 text-[11px] font-bold text-[#FF6B35] underline underline-offset-2 cursor-pointer"
            >
              Open 5-min Mercy Mode →
            </button>
          )}
        </div>
      </div>

      <section className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[#131814] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9CA3AF]">
              Today · Day {state.day} ({plan.planName})
            </p>
            <p className="text-sm font-bold text-[#F4F6F4] mt-0.5 truncate">
              {state.missedDayActive && !isDone ? '5-min Mercy Save goal' : `${currentDayPlan.minutes} min · ${currentDayPlan.title}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenOnboarding}
            className="text-[10px] font-semibold text-[#9CA3AF] hover:text-[#A3FF12] shrink-0 cursor-pointer"
          >
            Change plan
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onOpenCheckIn}
            className="btn-lime min-h-[48px] rounded-2xl flex items-center justify-center gap-1.5 text-xs px-3 cursor-pointer"
          >
            {isDone ? <CheckCircle2 className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
            {state.karan.status === 'done'
              ? 'Update Check-In'
              : state.karan.status === 'mercy'
                ? 'Upgrade to Full'
                : state.karan.status === 'rescued'
                  ? 'Log Bonus Win'
                  : 'Check In'}
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onOpenPassBaton}
            className="btn-surface min-h-[48px] rounded-2xl flex items-center justify-center gap-1.5 text-xs px-3 cursor-pointer"
          >
            <Repeat2 className="h-4 w-4 text-[#FF6B35]" />
            <span>Pass Baton</span>
            <span className="rounded-full bg-[#FF6B35]/20 text-[#FF6B35] px-1.5 py-0.5 text-[10px] font-bold tabular-nums">
              {state.rescueTokens}
            </span>
          </motion.button>
        </div>
      </section>

      {state.karan.checkIn && (
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-[rgba(163,255,18,0.28)] bg-[#131814] p-3.5"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-xl bg-[#A3FF12]/20 text-[#A3FF12] flex items-center justify-center text-xs font-extrabold">
                KA
              </div>
              <div>
                <p className="text-xs font-bold text-[#F4F6F4]">
                  Karan (You) {karanMood ? karanMood.emoji : ''}
                </p>
                <p className="text-[10px] text-[#9CA3AF]">Checked in · {state.karan.checkIn.timestamp}</p>
              </div>
            </div>
            <span className="rounded-full bg-[#A3FF12]/16 text-[#A3FF12] px-2 py-0.5 text-[10px] font-bold tabular-nums">
              100%
            </span>
          </div>

          {state.karan.checkIn.snapPhotoUrl && (
            <img
              src={state.karan.checkIn.snapPhotoUrl}
              alt="Your check-in snap"
              className="mt-2.5 h-28 w-full object-cover rounded-xl"
            />
          )}

          {state.karan.checkIn.voiceNote && (
            <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-[#0A0D0B] px-3 py-2 text-[11px] text-[#F4F6F4]">
              <Mic className="h-3.5 w-3.5 text-[#A3FF12] shrink-0" />
              <span className="truncate">{state.karan.checkIn.voiceNote}</span>
            </div>
          )}

          {state.karan.checkIn.foodSample && (
            <div className="mt-2 flex items-center gap-2 rounded-xl bg-[#0A0D0B] px-3 py-2 text-[11px] text-[#9CA3AF]">
              <Utensils className="h-3.5 w-3.5 text-[#FF6B35] shrink-0" />
              <span className="truncate">
                <strong className="text-[#F4F6F4]">{state.karan.checkIn.foodSample.label}</strong> · zero calorie math
              </span>
            </div>
          )}
        </motion.section>
      )}

      {state.karan.status === 'mercy' && state.karan.mercyChoice && (
        <section className="rounded-2xl border border-[rgba(255,107,53,0.34)] bg-[rgba(255,107,53,0.08)] p-3.5 flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF6B35]">Mercy Save logged</p>
            <p className="text-xs font-bold text-[#F4F6F4] mt-0.5">{state.karan.mercyChoice.label}</p>
            <p className="text-[11px] text-[#9CA3AF]">Counted toward today’s 100% ring · zero guilt</p>
          </div>
          <span className="rounded-full bg-[#FF6B35] text-[#0A0D0B] px-2.5 py-1 text-[10px] font-extrabold shrink-0">
            5m
          </span>
        </section>
      )}

      <section>
        <div className="flex items-center justify-between mb-2.5 px-0.5">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F4F6F4]">Pod Feed</h2>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#9CA3AF]">
            {snapsBlurred ? (
              <>
                <EyeOff className="h-3 w-3 text-[#FF6B35]" />
                Day 2 blurred
              </>
            ) : (
              <>
                <LockOpen className="h-3 w-3 text-[#A3FF12]" />
                Simulated friends
              </>
            )}
          </span>
        </div>

        <div className="space-y-3">
          {state.friends.map((friend) => (
            <article
              key={friend.id}
              className="rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[#131814] p-3.5 overflow-hidden"
            >
              <div className="flex items-start justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className="h-10 w-10 rounded-2xl flex items-center justify-center text-xs font-extrabold shrink-0"
                    style={{ backgroundColor: `${friend.accent}20`, color: friend.accent }}
                  >
                    {friend.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#F4F6F4] flex items-center gap-1.5 flex-wrap">
                      {friend.name}
                      <span className="text-sm">{friend.mood}</span>
                      {friend.clutchSaves > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[rgba(255,107,53,0.18)] border border-[rgba(255,107,53,0.35)] px-2 py-0.5 text-[10px] font-bold text-[#FF6B35]">
                          <Award className="h-3 w-3" />
                          Clutch Saver
                        </span>
                      )}
                    </p>
                    <p className="text-[11px] text-[#9CA3AF] truncate">
                      {friend.activity} · {friend.snapTime}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[rgba(163,255,18,0.14)] px-2.5 py-1 text-[10px] font-extrabold text-[#A3FF12] tabular-nums shrink-0">
                  {friend.effortPct}%
                </span>
              </div>

              <div className="relative rounded-xl overflow-hidden">
                <div
                  className={snapsBlurred ? 'blur-md scale-[1.03] select-none pointer-events-none transition-all duration-500' : 'transition-all duration-500'}
                >
                  <SimulatedSnapArt variant={friend.snapVariant} />
                  <p className="text-xs text-[#F4F6F4] mt-2.5 leading-relaxed">{friend.caption}</p>
                  <div className="mt-2 flex items-center gap-1.5 text-[10px] text-[#9CA3AF]">
                    <Mic className="h-3 w-3 text-[#A3FF12] shrink-0" />
                    <span className="truncate">{friend.voiceLabel}</span>
                  </div>
                  <p className="text-[10px] text-[#9CA3AF] mt-1">{friend.foodNote}</p>
                </div>

                {snapsBlurred && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0A0D0B]/48 backdrop-blur-[1px] rounded-xl p-3 text-center">
                    <EyeOff className="h-5 w-5 text-[#A3FF12] mb-1" />
                    <p className="text-xs font-bold text-[#F4F6F4]">Check in to unlock {friend.name}’s snap</p>
                    <p className="text-[10px] text-[#9CA3AF] mt-0.5">Or unlock gently with a 5-min Mercy Save</p>
                  </div>
                )}
              </div>

              <div className="mt-3 pt-2.5 border-t border-[rgba(255,255,255,0.06)] flex items-center gap-1.5">
                {REACTION_OPTIONS.map((rx) => {
                  const reacted = Boolean(friend.userReacted?.[rx.id])
                  const count = friend.reactions?.[rx.id] || 0
                  return (
                    <motion.button
                      key={rx.id}
                      type="button"
                      whileTap={{ scale: 0.88 }}
                      onClick={() => onToggleReaction(friend.id, rx.id)}
                      aria-pressed={reacted}
                      aria-label={`React ${rx.label} to ${friend.name}`}
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer"
                      style={{
                        backgroundColor: reacted ? 'rgba(163,255,18,0.16)' : '#0A0D0B',
                        border: reacted ? '1px solid rgba(163,255,18,0.45)' : '1px solid rgba(255,255,255,0.08)',
                        color: reacted ? '#A3FF12' : '#9CA3AF',
                      }}
                    >
                      <span>{rx.emoji}</span>
                      <span className="tabular-nums">{count}</span>
                    </motion.button>
                  )
                })}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
