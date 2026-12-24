import { useState } from 'react'
import { motion } from 'motion/react'
import { Award, CheckCircle2, Download, Lock, Share2, Sparkles, TrendingUp } from 'lucide-react'
import { WEEK_TWO_CHALLENGES } from '../data/plans'
import { POD_META } from '../data/podSeed'
import { renderStoryCardBlob } from '../utils/storyCanvas'

export function RecapView({
  state,
  stats,
  onSelectChallenge,
  onAcceptChallenge,
  onJumpToDay7,
  onToast,
  realMode = false,
  podName = POD_META.name,
}) {
  const [sharing, setSharing] = useState(false)
  const [sharedStatus, setSharedStatus] = useState(null)

  const unlocked = state.day >= 7
  const activeChallenge =
    WEEK_TWO_CHALLENGES.find((c) => c.id === state.week2ChallengeId) || WEEK_TWO_CHALLENGES[0]

  const handleShareStory = async () => {
    setSharing(true)
    try {
      const blob = await renderStoryCardBlob({
        podName,
        stats,
        challengeTitle: activeChallenge.title,
      })

      if (!blob) {
        setSharedStatus('Story card ready! Take a screenshot or try again.')
        return
      }

      const file = new File([blob], 'tether-iron-club-recap.png', { type: 'image/png' })
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: `${podName} · Week 1 Recap`,
            text: `We hit ${stats.daysHit}/7 gym days together on Tether. ${POD_META.tagline}`,
          })
          setSharedStatus('Shared to Story via your device share sheet!')
          onToast('Story card shared!')
          return
        } catch {
          // Fall through to PNG download if share sheet is dismissed or unsupported.
        }
      }

      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = 'tether-iron-club-recap.png'
      document.body.appendChild(anchor)
      anchor.click()
      document.body.removeChild(anchor)
      window.setTimeout(() => URL.revokeObjectURL(url), 4000)

      setSharedStatus('Story card downloaded (1080×1920 PNG) — ready to post to your Story!')
      onToast('Story PNG saved to device!')
    } finally {
      setSharing(false)
    }
  }

  if (!unlocked) {
    return (
      <div className="space-y-4 pb-6">
        <section className="rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[#131814] p-5 text-center">
          <div className="h-14 w-14 rounded-2xl bg-[#181F1A] border border-[rgba(255,255,255,0.10)] flex items-center justify-center mx-auto">
            <Lock className="h-6 w-6 text-[#A3FF12]" />
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A3FF12] mt-4">Day 7 Unlock</p>
          <h1 className="text-xl font-extrabold text-[#F4F6F4] mt-1">
            Your Week 1 Gym Story unlocks on Day 7
          </h1>
          <p className="text-xs text-[#9CA3AF] mt-2 leading-relaxed max-w-[280px] mx-auto">
            Keep showing up with Priya & Aarav. On Day 7 you’ll unlock your shareable Story card, Clutch Saver stats,
            and a new Week 2 co-op gym challenge.
          </p>

          <div className="mt-5">
            <div className="flex items-center justify-between text-[11px] text-[#9CA3AF] mb-1.5">
              <span>Progress to unlock</span>
              <span className="font-bold text-[#F4F6F4] tabular-nums">Day {state.day} / 7</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#0A0D0B] border border-[rgba(255,255,255,0.06)] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, Math.round((state.day / 7) * 100))}%` }}
                className="h-full rounded-full bg-[#A3FF12]"
              />
            </div>
          </div>

          {!realMode && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={onJumpToDay7}
              className="btn-lime w-full min-h-[48px] rounded-2xl mt-5 flex items-center justify-center gap-2 text-xs cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              Demo: Jump to Day 7 Recap
            </motion.button>
          )}
        </section>

        <section className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[#131814] p-4">
          <p className="text-xs font-bold text-[#F4F6F4]">What’s inside your Recap</p>
          <ul className="mt-2.5 space-y-2 text-xs text-[#9CA3AF]">
            <li>• Pod days hit together (no weights or calories compared)</li>
            <li>• Clutch Saves & Top Saver shout-out</li>
            <li>• Personal ramp: {stats.startSets} sets → {stats.endSets} sets</li>
            <li>• Exportable 1080×1920 PNG Story card</li>
          </ul>
        </section>
      </div>
    )
  }

  return (
    <div className="space-y-4 pb-6">
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[28px] border border-[rgba(163,255,18,0.32)] bg-[#131814] p-5 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -left-16 h-44 w-44 rounded-full bg-[#A3FF12]/16 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-16 h-44 w-44 rounded-full bg-[#FF6B35]/18 blur-3xl"
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A3FF12]">
                Tether · Week 1 Gym Recap
              </p>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#F4F6F4] mt-1">{podName}</h1>
            </div>
            <span className="rounded-full bg-[rgba(163,255,18,0.16)] border border-[rgba(163,255,18,0.35)] px-2.5 py-1 text-[10px] font-bold text-[#A3FF12] shrink-0">
              Day 7
            </span>
          </div>

          <p className="text-xs text-[#9CA3AF] mt-1">{POD_META.tagline}</p>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-[#0A0D0B] border border-[rgba(255,255,255,0.08)] p-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF]">Days Hit</p>
              <p className="text-3xl font-extrabold text-[#A3FF12] mt-1 tabular-nums">
                {stats.daysHit}
                <span className="text-base text-[#9CA3AF]">/7</span>
              </p>
            </div>
            <div className="rounded-2xl bg-[#0A0D0B] border border-[rgba(255,255,255,0.08)] p-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF]">Clutch Saves</p>
              <p className="text-3xl font-extrabold text-[#FF6B35] mt-1 tabular-nums">{stats.clutchSaves}</p>
            </div>
          </div>

          <div className="mt-2.5 rounded-2xl bg-[#0A0D0B] border border-[rgba(255,255,255,0.08)] p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-[#FF6B35]" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF]">Top Saver</p>
                <p className="text-base font-extrabold text-[#F4F6F4]">{stats.topSaver}</p>
              </div>
            </div>
            <span className="rounded-full bg-[rgba(255,107,53,0.16)] px-2.5 py-1 text-[10px] font-bold text-[#FF6B35]">
              Bonus Set MVP
            </span>
          </div>

          <div className="mt-2.5 rounded-2xl bg-[#0A0D0B] border border-[rgba(255,255,255,0.08)] p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <TrendingUp className="h-5 w-5 text-[#A3FF12]" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF]">
                  Personal Progress
                </p>
                <p className="text-lg font-extrabold text-[#F4F6F4] tabular-nums">
                  {stats.startSets} sets → {stats.endSets} sets
                </p>
              </div>
            </div>
            <span className="text-[10px] font-semibold text-[#9CA3AF]">No weights</span>
          </div>

          {stats.usesSimulatedWeekHistory && (
            <p className="mt-3 text-[10px] text-[#9CA3AF] leading-relaxed">
              Note: Days 1–6 include simulated baseline history so you can preview the full Day 7 recap in one click.
            </p>
          )}
        </div>
      </motion.article>

      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        disabled={sharing}
        onClick={handleShareStory}
        className="btn-lime w-full min-h-[52px] rounded-2xl flex items-center justify-center gap-2 text-sm cursor-pointer"
      >
        {sharing ? <Download className="h-4 w-4 animate-bounce" /> : <Share2 className="h-4 w-4" />}
        {sharing ? 'Rendering Story PNG…' : 'Share to Story'}
      </motion.button>

      {sharedStatus && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          role="status"
          className="rounded-2xl border border-[rgba(163,255,18,0.35)] bg-[rgba(163,255,18,0.10)] px-3.5 py-3 flex items-start gap-2.5 text-xs text-[#F4F6F4]"
        >
          <CheckCircle2 className="h-4 w-4 text-[#A3FF12] mt-0.5 shrink-0" />
          <span>{sharedStatus}</span>
        </motion.div>
      )}

      <section className="rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[#131814] p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A3FF12]">Next up · Week 2</p>
        <h2 className="text-base font-extrabold text-[#F4F6F4] mt-1">New co-op gym challenge</h2>
        <div className="mt-3 space-y-2">
          {WEEK_TWO_CHALLENGES.map((ch) => {
            const active = state.week2ChallengeId === ch.id
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onSelectChallenge(ch.id)}
                aria-pressed={active}
                className="w-full rounded-2xl p-3 text-left transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'rgba(163,255,18,0.10)' : '#0A0D0B',
                  border: active ? '1px solid #A3FF12' : '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <p className="text-xs font-bold text-[#F4F6F4]">{ch.title}</p>
                <p className="text-[11px] text-[#9CA3AF] mt-0.5">{ch.detail}</p>
              </button>
            )
          })}
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={onAcceptChallenge}
          disabled={state.week2Accepted}
          className="btn-surface w-full min-h-[44px] rounded-2xl mt-3 flex items-center justify-center gap-2 text-xs cursor-pointer"
        >
          {state.week2Accepted ? (
            <>
              <CheckCircle2 className="h-4 w-4 text-[#A3FF12]" />
              Accepted: {activeChallenge.title}
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 text-[#A3FF12]" />
              Accept Week 2 Gym Challenge
            </>
          )}
        </motion.button>
      </section>
    </div>
  )
}
