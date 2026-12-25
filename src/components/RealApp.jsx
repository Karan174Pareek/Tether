import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, Loader2, RefreshCw, UserPlus, WifiOff } from 'lucide-react'
import { usePodData } from '../hooks/usePodData'
import { getInitials } from '../utils/invite'
import { PhoneShell } from './PhoneShell'
import { OnboardingView } from './OnboardingView'
import { PodSetupView } from './PodSetupView'
import { RealPodHomeView } from './RealPodHomeView'
import { ProgressView } from './ProgressView'
import { computeMyProgress } from '../utils/progressStats'
import { RealPassBatonSheet } from './RealPassBatonSheet'
import { CheerNudgeSheet } from './CheerNudgeSheet'
import { AiCoachSheet } from './AiCoachSheet'
import { RealInviteSheet } from './RealInviteSheet'
import { ProfileSheet } from './ProfileSheet'
import { MercyView } from './MercyView'
import { RecapView } from './RecapView'
import { BottomNav } from './BottomNav'
import { CheckInSheet } from './CheckInSheet'
import { ConfettiBurst } from './ConfettiBurst'

export function RealApp({ user, onSignOut, onChangePassword }) {
  const data = usePodData(user)
  const [activeTab, setActiveTab] = useState('pod')
  const [editingPlan, setEditingPlan] = useState(false)
  const [checkInOpen, setCheckInOpen] = useState(false)
  const [batonOpen, setBatonOpen] = useState(false)
  const [nudgeOpen, setNudgeOpen] = useState(false)
  const [coachOpen, setCoachOpen] = useState(false)
  const [coachExercise, setCoachExercise] = useState('')
  const [inviteOpen, setInviteOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [selectedChallengeId, setSelectedChallengeId] = useState('new-machine')
  const [confettiCount, setConfettiCount] = useState(0)

  const handleSaveOnboarding = async (levelId, quitReasonId) => {
    await data.saveOnboarding(levelId, quitReasonId)
    setEditingPlan(false)
  }

  const handleWorkoutSubmit = async (payload) => {
    try {
      await data.submitWorkout(payload)
      setConfettiCount((c) => c + 1)
    } catch (err) {
      data.showToast(err?.message || 'Could not save workout.', 'coral')
    }
  }

  const handleMercySubmit = async (option) => {
    try {
      await data.submitMercy(option)
      setConfettiCount((c) => c + 1)
    } catch (err) {
      data.showToast(err?.message || 'Could not save Mercy session.', 'coral')
    }
  }

  const handleCompleteBonusSet = async (requestId) => {
    try {
      await data.completeBonusSet(requestId)
      setConfettiCount((c) => c + 1)
    } catch (err) {
      data.showToast(err?.message || 'Could not complete bonus set.', 'coral')
    }
  }

  const otherFriends = data.members.filter((m) => m.user_id !== user.id)
  const myProgress = computeMyProgress({
    checkIns: data.checkIns,
    userId: user.id,
    weekStartDate: data.pod?.week_start_date || data.todayIso,
    todayIso: data.todayIso,
  })

  const recapState = {
    day: data.currentDay,
    week2ChallengeId: data.pod?.week2_accepted ? data.pod.week2_challenge_id : selectedChallengeId,
    week2Accepted: Boolean(data.pod?.week2_accepted),
  }

  const mercyState = {
    missedDayActive: data.missedYesterday,
    karan: { status: data.myTodayCheckIn?.kind === 'mercy' ? 'mercy' : 'pending' },
  }

  return (
    <PhoneShell day={data.currentDay} onOpenDemo={() => {}} showHeaderControls={false}>
      {data.isOffline && (
        <div role="status" className="shrink-0 flex items-center justify-center gap-2 bg-[rgba(255,107,53,0.18)] border-b border-[rgba(255,107,53,0.35)] px-4 py-1.5 text-[11px] font-bold text-[#FF6B35]">
          <WifiOff className="h-3.5 w-3.5" />
          Offline — changes won’t sync until you reconnect
        </div>
      )}

      <ConfettiBurst trigger={confettiCount} />

      {data.loading ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-3 px-6 text-center">
          <Loader2 className="h-7 w-7 text-[#A3FF12] animate-spin" />
          <p className="text-sm font-bold text-[#F4F6F4]">Loading your pod…</p>
          <p className="text-xs text-[#9CA3AF]">Syncing live check-ins and private snaps.</p>
        </div>
      ) : data.error ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-3 px-6 text-center">
          <div className="h-12 w-12 rounded-2xl bg-[rgba(255,107,53,0.16)] flex items-center justify-center">
            <AlertCircle className="h-6 w-6 text-[#FF6B35]" />
          </div>
          <p className="text-sm font-bold text-[#F4F6F4]">Could not load your pod</p>
          <p className="text-xs text-[#9CA3AF] leading-relaxed">{data.error}</p>
          <button
            type="button"
            onClick={data.refetch}
            className="btn-lime rounded-2xl px-4 py-2.5 text-xs inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry
          </button>
        </div>
      ) : !data.profile?.onboarding_completed || editingPlan ? (
        <OnboardingView
          initialLevelId={data.profile?.gym_level || 'never'}
          initialQuitReasonId={data.profile?.quit_reason || 'unsure'}
          submitLabel="Save my 7-day gym plan"
          onComplete={handleSaveOnboarding}
        />
      ) : !data.pod ? (
        <PodSetupView
          onCreatePod={data.createPod}
          onJoinPod={data.joinPodByCode}
          onSignOut={onSignOut}
        />
      ) : (
        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="shrink-0 flex items-center justify-between gap-2 px-5 pt-4 md:pt-2.5 pb-3 border-b border-[rgba(255,255,255,0.08)] bg-[#0A0D0B]/95 backdrop-blur-md">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#A3FF12] shrink-0" />
                <h1 className="text-sm font-extrabold tracking-tight text-[#F4F6F4] truncate">
                  {data.pod.name}
                </h1>
              </div>
              <p className="text-[11px] text-[#9CA3AF] mt-0.5 tabular-nums">
                Day {data.currentDay} of 7 · {data.members.length}/3 · {data.rescueTokens} tokens
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setInviteOpen(true)}
                aria-label="Invite friends"
                className="h-9 w-9 rounded-full flex items-center justify-center border border-[rgba(255,255,255,0.08)] bg-[#131814] text-[#9CA3AF] hover:text-[#F4F6F4] cursor-pointer"
              >
                <UserPlus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setProfileOpen(true)}
                aria-label="Open profile"
                className="h-9 w-9 rounded-full flex items-center justify-center border border-[rgba(163,255,18,0.35)] bg-[#A3FF12]/16 text-[11px] font-extrabold text-[#A3FF12] cursor-pointer"
              >
                {getInitials(data.profile?.display_name)}
              </button>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto phone-scroll px-5 pt-3">
            {activeTab === 'pod' && (
              <RealPodHomeView
                userId={user.id}
                pod={data.pod}
                members={data.members}
                todayCheckIns={data.todayCheckIns}
                myTodayCheckIn={data.myTodayCheckIn}
                incomingPendingBatons={data.incomingPendingBatons}
                incomingAcceptedBatons={data.incomingAcceptedBatons}
                incomingNudgesToday={data.incomingNudgesToday}
                myOutgoingActiveBaton={data.myOutgoingActiveBaton}
                batonRequests={data.batonRequests}
                reactions={data.reactions}
                signedSnaps={data.signedSnaps}
                plan={data.plan}
                currentDay={data.currentDay}
                currentDayPlan={data.currentDayPlan}
                missedYesterday={data.missedYesterday}
                snapsBlurred={data.snapsBlurred}
                ringPct={data.ringPct}
                rescueTokens={data.rescueTokens}
                onOpenCheckIn={() => setCheckInOpen(true)}
                onOpenPassBaton={() => setBatonOpen(true)}
                onOpenNudge={() => setNudgeOpen(true)}
                onOpenCoach={(exName = '') => {
                  setCoachExercise(exName)
                  setCoachOpen(true)
                }}
                onOpenInvite={() => setInviteOpen(true)}
                onRespondBaton={(id, accept) =>
                  data.respondBatonRequest(id, accept).catch((err) => data.showToast(err?.message || 'Action failed.', 'coral'))
                }
                onCompleteBonusSet={handleCompleteBonusSet}
                onToggleReaction={(ciId, emoji) =>
                  data.toggleReaction(ciId, emoji).catch((err) => data.showToast(err?.message || 'Could not react.', 'coral'))
                }
                onDeleteSnap={(ci) =>
                  data.deleteSnap(ci).then(() => data.showToast('Snap deleted.')).catch((err) => data.showToast(err?.message || 'Delete failed.', 'coral'))
                }
                onGoToMercy={() => setActiveTab('mercy')}
                onEditPlan={() => setEditingPlan(true)}
              />
            )}

            {activeTab === 'progress' && (
              <ProgressView
                progress={myProgress}
                onStartWorkout={() => {
                  setActiveTab('pod')
                  setCheckInOpen(true)
                }}
              />
            )}

            {activeTab === 'mercy' && (
              <MercyView
                realMode
                state={mercyState}
                plan={data.plan}
                onCompleteMercy={handleMercySubmit}
                onSimulateMissedDay={() => {}}
                onGoToPod={() => setActiveTab('pod')}
              />
            )}

            {activeTab === 'recap' && (
              <RecapView
                realMode
                podName={data.pod.name}
                state={recapState}
                stats={data.recapStats}
                onSelectChallenge={setSelectedChallengeId}
                onAcceptChallenge={() =>
                  data.acceptWeek2Challenge(selectedChallengeId).catch((err) => data.showToast(err?.message || 'Could not save challenge.', 'coral'))
                }
                onJumpToDay7={() => {}}
                onToast={data.showToast}
              />
            )}
          </main>

          <BottomNav
            activeTab={activeTab}
            onChange={setActiveTab}
            mercyAlert={data.missedYesterday && !data.myTodayCheckIn}
            recapUnlocked={data.currentDay >= 7}
          />
        </div>
      )}

      <AnimatePresence>
        {data.toast && (
          <motion.div
            key={data.toast.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            role="status"
            className="pointer-events-none fixed md:absolute bottom-24 left-4 right-4 z-50 mx-auto max-w-[360px] rounded-2xl border px-3.5 py-2.5 text-center text-xs font-bold shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
            style={{
              backgroundColor: '#131814',
              borderColor: data.toast.tone === 'coral' ? 'rgba(255,107,53,0.55)' : 'rgba(163,255,18,0.55)',
              color: data.toast.tone === 'coral' ? '#FF6B35' : '#A3FF12',
            }}
          >
            {data.toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {data.pod && (
        <>
          <CheckInSheet
            realMode
            open={checkInOpen}
            onClose={() => setCheckInOpen(false)}
            dayPlan={data.currentDayPlan}
            onSubmit={handleWorkoutSubmit}
            onAskCoach={(exName) => {
              setCoachExercise(exName)
              setCoachOpen(true)
            }}
          />
          <RealPassBatonSheet
            open={batonOpen}
            onClose={() => setBatonOpen(false)}
            podName={data.pod.name}
            friends={otherFriends}
            rescueTokens={data.rescueTokens}
            lastRescuerId={data.lastRescuerId}
            onSend={data.sendBatonRequest}
          />
          <RealInviteSheet
            open={inviteOpen}
            onClose={() => setInviteOpen(false)}
            pod={data.pod}
            members={data.members}
            onToast={data.showToast}
          />
          <CheerNudgeSheet
            open={nudgeOpen}
            onClose={() => setNudgeOpen(false)}
            friends={otherFriends}
            nudgedFriendIdsToday={data.nudgedFriendIdsToday}
            onSend={data.sendNudge}
          />
          <AiCoachSheet
            open={coachOpen}
            onClose={() => setCoachOpen(false)}
            initialExerciseName={coachExercise}
          />
        </>
      )}

      <ProfileSheet
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        profile={data.profile}
        email={user.email}
        plan={data.plan}
        mySnaps={data.mySnaps}
        onUpdateName={data.updateDisplayName}
        onEditPlan={() => setEditingPlan(true)}
        onChangePassword={onChangePassword}
        onDeleteSnap={data.deleteSnap}
        onSignOut={onSignOut}
        onDeleteAccount={data.deleteAccount}
      />
    </PhoneShell>
  )
}
