import { motion } from 'motion/react'
import {
  Award,
  Check,
  CheckCircle2,
  Dumbbell,
  EyeOff,
  Flame,
  HeartHandshake,
  Megaphone,
  Repeat2,
  Sparkles,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react'
import { MOOD_OPTIONS, NUDGE_PRESETS, REACTION_OPTIONS, RESCUE_REASONS } from '../data/plans'
import { getInitials } from '../utils/invite'
import { EnergyRing } from './EnergyRing'

export function RealPodHomeView({
  userId,
  pod,
  members,
  todayCheckIns,
  myTodayCheckIn,
  incomingPendingBatons,
  incomingAcceptedBatons,
  incomingNudgesToday,
  myOutgoingActiveBaton,
  batonRequests,
  reactions,
  signedSnaps,
  plan,
  currentDay,
  currentDayPlan,
  missedYesterday,
  snapsBlurred,
  ringPct,
  rescueTokens,
  onOpenCheckIn,
  onOpenPassBaton,
  onOpenNudge,
  onOpenCoach,
  onOpenInvite,
  onRespondBaton,
  onCompleteBonusSet,
  onToggleReaction,
  onDeleteSnap,
  onGoToMercy,
  onEditPlan,
}) {
  const ringMembers = members.map((m) => {
    const ci = todayCheckIns.find((c) => c.user_id === m.user_id)
    return {
      id: m.user_id,
      name: m.user_id === userId ? 'You' : m.profiles?.display_name?.split(' ')[0] || 'Friend',
      effortPct: ci ? 100 : 0,
      status: ci ? (ci.kind === 'mercy' ? 'mercy' : ci.kind === 'rescued' ? 'rescued' : 'done') : 'pending',
    }
  })

  const soloUser = members.length <= 1
  const otherFriends = members.filter((m) => m.user_id !== userId)

  const nameForUser = (uid) => {
    if (uid === userId) return 'You'
    return members.find((m) => m.user_id === uid)?.profiles?.display_name || 'Friend'
  }

  let nudgeText = soloUser
    ? 'Invite up to 2 friends to fill your pod ring. Solo progress still counts!'
    : myTodayCheckIn
      ? 'Today is locked in. Live updates sync automatically when friends finish.'
      : missedYesterday
        ? 'Missed yesterday? Zero guilt. Swap to a 5-min stretch or easy treadmill walk in Mercy Mode.'
        : snapsBlurred
          ? 'Day 2 unlock: finish your workout (or Mercy Save) to unblur friends’ gym snaps.'
          : `${currentDayPlan.exercises.length} guided moves ready for Day ${currentDay}. No weights compared.`

  const nudgeTone = missedYesterday && !myTodayCheckIn ? 'coral' : 'lime'

  const clutchCountFor = (uid) =>
    batonRequests.filter((r) => r.to_user_id === uid && r.status === 'completed').length

  return (
    <div className="space-y-4 pb-6">
      <EnergyRing percent={ringPct} members={ringMembers} karanStatus={myTodayCheckIn ? myTodayCheckIn.kind === 'workout' ? 'done' : myTodayCheckIn.kind : 'pending'} />

      {soloUser && (
        <section className="rounded-2xl border border-dashed border-[rgba(163,255,18,0.45)] bg-[rgba(163,255,18,0.08)] p-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-extrabold text-[#F4F6F4]">Invite your friends</p>
            <p className="text-xs text-[#9CA3AF] mt-0.5">
              {pod.name} has 1/3 members. Share code <strong className="text-[#A3FF12]">{pod.invite_code}</strong>.
            </p>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onOpenInvite}
            className="btn-lime rounded-xl px-3.5 py-2.5 text-xs inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <UserPlus className="h-3.5 w-3.5" />
            Invite
          </motion.button>
        </section>
      )}

      {incomingPendingBatons.map((req) => {
        const reasonMeta = RESCUE_REASONS.find((r) => r.id === req.reason) || RESCUE_REASONS[0]
        return (
          <section
            key={req.id}
            className="rounded-2xl border border-[rgba(255,107,53,0.45)] bg-[rgba(255,107,53,0.12)] p-3.5 space-y-2.5"
          >
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF6B35]">
                Incoming Baton Request · {reasonMeta.emoji} {reasonMeta.label}
              </p>
              <p className="text-sm font-bold text-[#F4F6F4] mt-0.5">
                {nameForUser(req.from_user_id)} asked you to cover 1 bonus set
              </p>
              <p className="text-[11px] text-[#9CA3AF]">Token is used only if you accept. Ring moves after you log the bonus set.</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onRespondBaton(req.id, false)}
                className="btn-surface min-h-[42px] rounded-xl text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
                Decline
              </button>
              <button
                type="button"
                onClick={() => onRespondBaton(req.id, true)}
                className="btn-coral min-h-[42px] rounded-xl text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Check className="h-3.5 w-3.5" />
                Accept
              </button>
            </div>
          </section>
        )
      })}

      {incomingAcceptedBatons.map((req) => (
        <section
          key={req.id}
          className="rounded-2xl border border-[rgba(163,255,18,0.4)] bg-[rgba(163,255,18,0.10)] p-3.5 space-y-2.5"
        >
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#A3FF12]">
              Rescue Accepted · Pending Bonus Set
            </p>
            <p className="text-xs font-bold text-[#F4F6F4] mt-0.5">
              Complete 1 bonus set to rescue {nameForUser(req.from_user_id)} and move the ring.
            </p>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => onCompleteBonusSet(req.id)}
            className="btn-lime w-full min-h-[44px] rounded-xl text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Award className="h-4 w-4" />
            I did 1 bonus set — earn Clutch Saver
          </motion.button>
        </section>
      ))}

      {myOutgoingActiveBaton && (
        <div className="rounded-2xl border border-[rgba(255,107,53,0.3)] bg-[#131814] p-3 text-xs text-[#9CA3AF]">
          <strong className="text-[#FF6B35]">
            {myOutgoingActiveBaton.status === 'pending' ? 'Baton request pending:' : 'Baton accepted:'}
          </strong>{' '}
          {myOutgoingActiveBaton.status === 'pending'
            ? `Waiting for ${nameForUser(myOutgoingActiveBaton.to_user_id)} to accept or decline (token not used yet).`
            : `${nameForUser(myOutgoingActiveBaton.to_user_id)} accepted! Ring updates once they complete the bonus set.`}
        </div>
      )}

      {(incomingNudgesToday || []).map((nudge) => {
        const preset = NUDGE_PRESETS.find((p) => p.id === nudge.preset) || NUDGE_PRESETS[0]
        return (
          <div
            key={nudge.id}
            className="rounded-2xl border border-[rgba(163,255,18,0.34)] bg-[rgba(163,255,18,0.10)] px-3.5 py-2.5 flex items-center gap-2.5 text-xs text-[#F4F6F4]"
          >
            <span className="text-lg shrink-0">{preset.emoji}</span>
            <p className="leading-snug">
              <strong className="text-[#A3FF12]">{nameForUser(nudge.from_user_id)}:</strong> {preset.text}
            </p>
          </div>
        )
      })}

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
          {missedYesterday && !myTodayCheckIn && (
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
              Day {currentDay} · {plan.planName}
            </p>
            <p className="text-sm font-bold text-[#F4F6F4] mt-0.5 truncate">
              {currentDayPlan.title} · {currentDayPlan.exercises.length} moves
            </p>
          </div>
          <button
            type="button"
            onClick={onEditPlan}
            className="text-[10px] font-semibold text-[#9CA3AF] hover:text-[#A3FF12] shrink-0 cursor-pointer"
          >
            Edit plan
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onOpenCheckIn}
            className="btn-lime min-h-[48px] rounded-2xl flex items-center justify-center gap-1.5 text-xs px-3 cursor-pointer"
          >
            {myTodayCheckIn ? <CheckCircle2 className="h-4 w-4" /> : <Dumbbell className="h-4 w-4" />}
            {myTodayCheckIn ? 'Update Workout' : 'Start Workout'}
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            disabled={otherFriends.length === 0}
            onClick={onOpenPassBaton}
            className="btn-surface min-h-[48px] rounded-2xl flex items-center justify-center gap-1.5 text-xs px-3 cursor-pointer"
          >
            <Repeat2 className="h-4 w-4 text-[#FF6B35]" />
            <span>Pass Baton</span>
            <span className="rounded-full bg-[#FF6B35]/20 text-[#FF6B35] px-1.5 py-0.5 text-[10px] font-bold tabular-nums">
              {rescueTokens}
            </span>
          </motion.button>
        </div>

        <div className={otherFriends.length > 0 ? 'mt-2 grid grid-cols-2 gap-2' : 'mt-2'}>
          {otherFriends.length > 0 && (
            <button
              type="button"
              onClick={onOpenNudge}
              className="w-full min-h-[40px] rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#0A0D0B] text-[11px] font-bold text-[#F4F6F4] hover:border-[#A3FF12]/40 inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Megaphone className="h-3.5 w-3.5 text-[#A3FF12]" />
              Cheer / nudge
            </button>
          )}
          <button
            type="button"
            onClick={() => onOpenCoach('')}
            className="w-full min-h-[40px] rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#0A0D0B] text-[11px] font-bold text-[#F4F6F4] hover:border-[#A3FF12]/40 inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#A3FF12]" />
            Ask AI Coach
          </button>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-2.5 px-0.5">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F4F6F4]">Today’s Pod Feed</h2>
          <span className="text-[10px] font-semibold text-[#9CA3AF]">
            {todayCheckIns.length}/{members.length} checked in
          </span>
        </div>

        {todayCheckIns.length === 0 ? (
          <div className="rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[#131814] p-5 text-center">
            <p className="text-sm font-bold text-[#F4F6F4]">No check-ins yet today</p>
            <p className="text-xs text-[#9CA3AF] mt-1">
              Be the first in {pod.name} to tick your beginner sets and light up the ring.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {todayCheckIns.map((ci) => {
              const isMe = ci.user_id === userId
              const member = members.find((m) => m.user_id === ci.user_id)
              const displayName = isMe ? 'You' : member?.profiles?.display_name || 'Friend'
              const moodMeta = MOOD_OPTIONS.find((m) => m.id === ci.mood)
              const hideFriendSnap = !isMe && snapsBlurred
              const snapUrl = ci.snap_path && !hideFriendSnap ? signedSnaps[ci.snap_path] : null
              const saves = clutchCountFor(ci.user_id)

              return (
                <article
                  key={ci.id}
                  className="rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[#131814] p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="h-10 w-10 rounded-2xl bg-[#A3FF12]/16 text-[#A3FF12] flex items-center justify-center text-xs font-extrabold shrink-0">
                        {getInitials(member?.profiles?.display_name || displayName)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#F4F6F4] flex items-center gap-1.5 flex-wrap">
                          {displayName} {moodMeta?.emoji || ''}
                          {saves > 0 && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[rgba(255,107,53,0.18)] px-2 py-0.5 text-[10px] font-bold text-[#FF6B35]">
                              <Award className="h-3 w-3" />
                              Clutch Saver
                            </span>
                          )}
                        </p>
                        <p className="text-[11px] text-[#9CA3AF]">
                          {ci.kind === 'mercy'
                            ? `Mercy Save · ${ci.mercy_label || '5 min reset'}`
                            : ci.kind === 'rescued'
                              ? `Rescued by ${nameForUser(ci.rescued_by)} (bonus set)`
                              : `${ci.sets_done}/${ci.sets_total} sets done · own plan`}
                        </p>
                      </div>
                    </div>
                    <span
                      className="rounded-full px-2.5 py-1 text-[10px] font-extrabold tabular-nums shrink-0"
                      style={{
                        backgroundColor: ci.kind === 'workout' ? 'rgba(163,255,18,0.14)' : 'rgba(255,107,53,0.16)',
                        color: ci.kind === 'workout' ? '#A3FF12' : '#FF6B35',
                      }}
                    >
                      100%
                    </span>
                  </div>

                  {ci.snap_path && (
                    <div className="mt-3 relative rounded-xl overflow-hidden">
                      {hideFriendSnap ? (
                        <div className="h-28 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#0A0D0B] flex flex-col items-center justify-center text-center p-3">
                          <EyeOff className="h-5 w-5 text-[#A3FF12] mb-1" />
                          <p className="text-xs font-bold text-[#F4F6F4]">Check in to unlock {displayName}’s snap</p>
                          <p className="text-[10px] text-[#9CA3AF]">Or log a 5-min Mercy Save</p>
                        </div>
                      ) : snapUrl ? (
                        <div className="relative">
                          <img src={snapUrl} alt={`${displayName} gym snap`} className="h-36 w-full object-cover rounded-xl" />
                          {isMe && (
                            <button
                              type="button"
                              onClick={() => onDeleteSnap(ci)}
                              aria-label="Delete my snap"
                              className="absolute top-2 right-2 h-8 w-8 rounded-full bg-[#0A0D0B]/85 text-[#FF6B35] flex items-center justify-center cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      ) : (
                        <div className="h-24 rounded-xl bg-[#0A0D0B] animate-pulse" />
                      )}
                    </div>
                  )}

                  <div className="mt-3 pt-2.5 border-t border-[rgba(255,255,255,0.06)] flex items-center gap-1.5">
                    {REACTION_OPTIONS.map((rx) => {
                      const matches = reactions.filter((r) => r.check_in_id === ci.id && r.emoji === rx.id)
                      const reacted = matches.some((r) => r.user_id === userId)
                      return (
                        <motion.button
                          key={rx.id}
                          type="button"
                          whileTap={{ scale: 0.88 }}
                          onClick={() => onToggleReaction(ci.id, rx.id)}
                          aria-pressed={reacted}
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer"
                          style={{
                            backgroundColor: reacted ? 'rgba(163,255,18,0.16)' : '#0A0D0B',
                            border: reacted ? '1px solid rgba(163,255,18,0.45)' : '1px solid rgba(255,255,255,0.08)',
                            color: reacted ? '#A3FF12' : '#9CA3AF',
                          }}
                        >
                          <span>{rx.emoji}</span>
                          <span className="tabular-nums">{matches.length}</span>
                        </motion.button>
                      )
                    })}
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
