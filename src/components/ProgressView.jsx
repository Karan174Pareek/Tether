import { motion } from 'motion/react'
import { Activity, Calendar, CheckCircle2, HeartHandshake, Repeat2, TrendingUp } from 'lucide-react'

export function ProgressView({ progress, isDemo = false, onStartWorkout }) {
  const hasData = progress.totalSessions > 0 || progress.rescuedCount > 0
  const maxSets = Math.max(1, progress.week1.sets, progress.currentWeek.sets)
  const maxSessions = Math.max(1, progress.week1.sessions, progress.currentWeek.sessions)

  if (!hasData) {
    return (
      <div className="space-y-4 pb-6">
        <section className="rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[#131814] p-6 text-center">
          <div className="h-14 w-14 rounded-2xl bg-[#181F1A] border border-[rgba(255,255,255,0.10)] flex items-center justify-center mx-auto">
            <TrendingUp className="h-6 w-6 text-[#A3FF12]" />
          </div>
          <h1 className="text-xl font-extrabold text-[#F4F6F4] mt-4">No progress logged yet</h1>
          <p className="text-xs text-[#9CA3AF] mt-2 leading-relaxed max-w-[260px] mx-auto">
            Complete your first guided workout (or Mercy Save) to see real sessions, sets, and weekly comparison here.
            No fake numbers, weights, or calories.
          </p>
          {onStartWorkout && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={onStartWorkout}
              className="btn-lime w-full min-h-[48px] rounded-2xl mt-5 text-xs cursor-pointer"
            >
              Start today’s workout
            </motion.button>
          )}
        </section>
      </div>
    )
  }

  return (
    <div className="space-y-4 pb-6">
      <section className="rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[#131814] p-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A3FF12]">
              My Progress {isDemo ? '· Demo data' : '· Real data'}
            </p>
            <h1 className="text-xl font-extrabold text-[#F4F6F4] mt-1">Showing up adds up.</h1>
          </div>
          <span className="rounded-full bg-[#181F1A] border border-[rgba(255,255,255,0.08)] px-2.5 py-1 text-[10px] font-bold text-[#9CA3AF]">
            No weights
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl bg-[#0A0D0B] border border-[rgba(255,255,255,0.08)] p-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3 text-[#A3FF12]" />
              Sessions
            </p>
            <p className="text-3xl font-extrabold text-[#A3FF12] mt-1 tabular-nums">{progress.totalSessions}</p>
            <p className="text-[10px] text-[#9CA3AF] mt-0.5">
              {progress.workoutsCount} full · {progress.mercyCount} mercy
            </p>
          </div>
          <div className="rounded-2xl bg-[#0A0D0B] border border-[rgba(255,255,255,0.08)] p-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] flex items-center gap-1">
              <Activity className="h-3 w-3 text-[#FF6B35]" />
              Sets ticked
            </p>
            <p className="text-3xl font-extrabold text-[#F4F6F4] mt-1 tabular-nums">{progress.totalSets}</p>
            <p className="text-[10px] text-[#9CA3AF] mt-0.5">Own plan only</p>
          </div>
        </div>

        {progress.rescuedCount > 0 && (
          <div className="mt-2.5 rounded-2xl bg-[rgba(255,107,53,0.10)] border border-[rgba(255,107,53,0.28)] px-3.5 py-2.5 flex items-center gap-2 text-xs text-[#F4F6F4]">
            <Repeat2 className="h-4 w-4 text-[#FF6B35] shrink-0" />
            <span>
              Rescued by pod friends: <strong>{progress.rescuedCount}</strong> day
              {progress.rescuedCount > 1 ? 's' : ''}
            </span>
          </div>
        )}
      </section>

      <section className="rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[#131814] p-4 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F4F6F4] flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#A3FF12]" />
            Week 1 vs Current Week
          </h2>
          <span className="text-[10px] font-semibold text-[#9CA3AF]">Week {progress.currentWeekNumber}</span>
        </div>

        {progress.isSameWeek ? (
          <p className="text-xs text-[#9CA3AF] leading-relaxed rounded-2xl bg-[#0A0D0B] border border-[rgba(255,255,255,0.06)] p-3">
            You’re in <strong className="text-[#F4F6F4]">Week 1</strong> right now — this becomes your baseline. Once
            Week 2 begins, you’ll see real side-by-side growth here.
          </p>
        ) : (
          <div className="flex items-center justify-between text-[11px] rounded-2xl bg-[#0A0D0B] border border-[rgba(255,255,255,0.06)] px-3 py-2">
            <span className="text-[#9CA3AF]">Change vs Week 1</span>
            <span className="font-bold tabular-nums" style={{ color: progress.setDelta >= 0 ? '#A3FF12' : '#FF6B35' }}>
              {progress.sessionDelta >= 0 ? '+' : ''}
              {progress.sessionDelta} sessions · {progress.setDelta >= 0 ? '+' : ''}
              {progress.setDelta} sets
            </span>
          </div>
        )}

        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-[#9CA3AF] font-semibold">Sets · Week 1</span>
              <span className="text-[#F4F6F4] font-bold tabular-nums">{progress.week1.sets}</span>
            </div>
            <div className="h-2.5 rounded-full bg-[#0A0D0B] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.round((progress.week1.sets / maxSets) * 100)}%` }}
                className="h-full rounded-full bg-[#9CA3AF]"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-[#A3FF12] font-semibold">Sets · Week {progress.currentWeekNumber}</span>
              <span className="text-[#A3FF12] font-bold tabular-nums">{progress.currentWeek.sets}</span>
            </div>
            <div className="h-2.5 rounded-full bg-[#0A0D0B] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.round((progress.currentWeek.sets / maxSets) * 100)}%` }}
                className="h-full rounded-full bg-[#A3FF12]"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-[rgba(255,255,255,0.06)] grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-[#0A0D0B] p-2.5">
              <p className="text-[10px] text-[#9CA3AF]">Week 1 sessions</p>
              <p className="text-lg font-extrabold text-[#F4F6F4] tabular-nums">{progress.week1.sessions}</p>
              <div className="h-1.5 rounded-full bg-[#181F1A] mt-1 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#9CA3AF]"
                  style={{ width: `${Math.round((progress.week1.sessions / maxSessions) * 100)}%` }}
                />
              </div>
            </div>
            <div className="rounded-xl bg-[#0A0D0B] p-2.5">
              <p className="text-[10px] text-[#A3FF12]">Week {progress.currentWeekNumber} sessions</p>
              <p className="text-lg font-extrabold text-[#A3FF12] tabular-nums">{progress.currentWeek.sessions}</p>
              <div className="h-1.5 rounded-full bg-[#181F1A] mt-1 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#A3FF12]"
                  style={{ width: `${Math.round((progress.currentWeek.sessions / maxSessions) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[#131814] p-4 space-y-2.5">
        <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F4F6F4]">Recent check-ins</h2>
        {progress.recentMoves.map((entry) => (
          <div key={entry.id} className="rounded-2xl bg-[#0A0D0B] border border-[rgba(255,255,255,0.06)] p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#F4F6F4]">{entry.date}</span>
              <span
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold"
                style={{
                  backgroundColor: entry.kind === 'workout' ? 'rgba(163,255,18,0.14)' : 'rgba(255,107,53,0.14)',
                  color: entry.kind === 'workout' ? '#A3FF12' : '#FF6B35',
                }}
              >
                {entry.kind === 'mercy' && <HeartHandshake className="h-3 w-3" />}
                {entry.kind === 'workout'
                  ? `${entry.setsDone} sets`
                  : entry.kind === 'mercy'
                    ? 'Mercy Save'
                    : 'Rescued'}
              </span>
            </div>
            {entry.moves.length > 0 && (
              <p className="text-[11px] text-[#9CA3AF] mt-1.5 leading-relaxed">
                {entry.moves.map((m) => (m.variant ? `${m.name} (${m.variant})` : m.name)).join(' · ')}
              </p>
            )}
            {entry.kind === 'mercy' && entry.mercyLabel && (
              <p className="text-[11px] text-[#9CA3AF] mt-1">{entry.mercyLabel}</p>
            )}
          </div>
        ))}
      </section>
    </div>
  )
}
