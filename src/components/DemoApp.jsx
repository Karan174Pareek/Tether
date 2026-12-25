import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, SlidersHorizontal, UserPlus } from 'lucide-react'
import { POD_META } from '../data/podSeed'
import { useTetherState } from '../hooks/useTetherState'
import { PhoneShell } from './PhoneShell'
import { OnboardingView } from './OnboardingView'
import { InviteView } from './InviteView'
import { PodHomeView } from './PodHomeView'
import { ProgressView } from './ProgressView'
import { computeMyProgress } from '../utils/progressStats'
import { MercyView } from './MercyView'
import { RecapView } from './RecapView'
import { BottomNav } from './BottomNav'
import { CheckInSheet } from './CheckInSheet'
import { PassBatonSheet } from './PassBatonSheet'
import { DemoPanelSheet } from './DemoPanelSheet'
import { ConfettiBurst } from './ConfettiBurst'

export function DemoApp({ onExitDemo }) {
  const {
    state,
    plan,
    currentDayPlan,
    ringPct,
    snapsBlurred,
    recapStats,
    showToast,
    completeOnboarding,
    setInviteJoined,
    enterPod,
    openOnboardingEdit,
    openInviteSheet,
    setActiveTab,
    submitWorkoutCheckIn,
    passTheBaton,
    completeMercySave,
    toggleReaction,
    setWeek2Challenge,
    acceptWeek2Challenge,
    simulateMissedDay,
    jumpToDay,
    resetDemo,
  } = useTetherState()

  const [checkInOpen, setCheckInOpen] = useState(false)
  const [batonOpen, setBatonOpen] = useState(false)
  const [demoOpen, setDemoOpen] = useState(false)
  const [confettiCount, setConfettiCount] = useState(0)
  const [demoTickAllSignal, setDemoTickAllSignal] = useState(0)

  const handleDemoTickAllSets = () => {
    if (state.screen !== 'app') enterPod()
    setActiveTab('pod')
    setDemoTickAllSignal((n) => n + 1)
    setCheckInOpen(true)
  }

  const demoCheckIns = []
  if (state.karan.checkIn) {
    demoCheckIns.push({
      id: `demo-day-${state.day}`,
      user_id: 'karan',
      pod_date: `Day ${state.day}`,
      kind: 'workout',
      sets_done: state.karan.checkIn.setsDone || 0,
      sets_total: state.karan.checkIn.setsTotal || 0,
      exercises_done: state.karan.checkIn.exercisesDone || [],
    })
  } else if (state.karan.status === 'mercy') {
    demoCheckIns.push({
      id: `demo-mercy-${state.day}`,
      user_id: 'karan',
      pod_date: `Day ${state.day}`,
      kind: 'mercy',
      mercy_label: state.karan.mercyChoice?.label || '5 min reset',
    })
  } else if (state.karan.status === 'rescued') {
    demoCheckIns.push({
      id: `demo-rescued-${state.day}`,
      user_id: 'karan',
      pod_date: `Day ${state.day}`,
      kind: 'rescued',
    })
  }
  const demoProgress = computeMyProgress({
    checkIns: demoCheckIns.map((ci) => ({ ...ci, pod_date: new Date().toISOString().slice(0, 10) })),
    userId: 'karan',
    weekStartDate: new Date().toISOString().slice(0, 10),
    todayIso: new Date().toISOString().slice(0, 10),
  })

  return (
    <PhoneShell
      day={state.day}
      onOpenDemo={() => setDemoOpen(true)}
      showHeaderControls={state.screen === 'app'}
      isDemoMode
    >
      <div className="shrink-0 flex items-center justify-between gap-2 bg-[rgba(255,107,53,0.16)] border-b border-[rgba(255,107,53,0.3)] px-4 py-1.5 text-[10px] font-bold text-[#FF6B35]">
        <span>DEMO MODE · Simulated friends & local sample data</span>
        <button
          type="button"
          onClick={onExitDemo}
          className="inline-flex items-center gap-1 text-[#F4F6F4] hover:underline cursor-pointer shrink-0"
        >
          <ArrowLeft className="h-3 w-3" />
          Sign in
        </button>
      </div>

      <ConfettiBurst trigger={confettiCount} />

      <AnimatePresence mode="wait">
        {state.screen === 'onboarding' && (
          <motion.div key="onboarding" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex-1 flex flex-col overflow-hidden">
            <OnboardingView
              initialLevelId={state.onboarding.levelId}
              initialQuitReasonId={state.onboarding.quitReasonId}
              onComplete={completeOnboarding}
            />
          </motion.div>
        )}

        {state.screen === 'invite' && (
          <motion.div key="invite" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex-1 flex flex-col overflow-hidden">
            <InviteView
              inviteJoined={state.inviteJoined}
              onToggleFriendJoined={setInviteJoined}
              onEnterPod={enterPod}
              onBack={openOnboardingEdit}
              onToast={showToast}
            />
          </motion.div>
        )}

        {state.screen === 'app' && (
          <motion.div key="app" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex flex-col overflow-hidden">
            <header className="shrink-0 flex items-center justify-between gap-2 px-5 pt-3 pb-3 border-b border-[rgba(255,255,255,0.08)] bg-[#0A0D0B]/95 backdrop-blur-md">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#A3FF12] shrink-0" />
                  <h1 className="text-sm font-extrabold tracking-tight text-[#F4F6F4] truncate">{POD_META.name}</h1>
                </div>
                <p className="text-[11px] text-[#9CA3AF] mt-0.5 tabular-nums">
                  Day {state.day} of 7 · {state.rescueTokens} rescue tokens
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={openInviteSheet}
                  aria-label="Open pod invite"
                  className="h-9 w-9 rounded-full flex items-center justify-center border border-[rgba(255,255,255,0.08)] bg-[#131814] text-[#9CA3AF] hover:text-[#F4F6F4] cursor-pointer"
                >
                  <UserPlus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDemoOpen(true)}
                  className="h-9 rounded-full inline-flex items-center gap-1.5 px-3 border border-[rgba(255,255,255,0.10)] bg-[#131814] text-[11px] font-bold text-[#F4F6F4] hover:border-[#A3FF12]/60 cursor-pointer"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#A3FF12]" />
                  Demo
                </button>
              </div>
            </header>

            <main className="flex-1 overflow-y-auto phone-scroll px-5 pt-3">
              {state.activeTab === 'pod' && (
                <PodHomeView
                  state={state}
                  plan={plan}
                  currentDayPlan={currentDayPlan}
                  ringPct={ringPct}
                  snapsBlurred={snapsBlurred}
                  onOpenCheckIn={() => setCheckInOpen(true)}
                  onOpenPassBaton={() => setBatonOpen(true)}
                  onToggleReaction={toggleReaction}
                  onGoToMercy={() => setActiveTab('mercy')}
                  onOpenOnboarding={openOnboardingEdit}
                />
              )}
              {state.activeTab === 'progress' && (
                <ProgressView
                  isDemo
                  progress={demoProgress}
                  onStartWorkout={() => {
                    setActiveTab('pod')
                    setCheckInOpen(true)
                  }}
                />
              )}
              {state.activeTab === 'mercy' && (
                <MercyView
                  state={state}
                  plan={plan}
                  onCompleteMercy={(opt) => {
                    completeMercySave(opt)
                    setConfettiCount((c) => c + 1)
                  }}
                  onSimulateMissedDay={simulateMissedDay}
                  onGoToPod={() => setActiveTab('pod')}
                />
              )}
              {state.activeTab === 'recap' && (
                <RecapView
                  state={state}
                  stats={recapStats}
                  onSelectChallenge={setWeek2Challenge}
                  onAcceptChallenge={acceptWeek2Challenge}
                  onJumpToDay7={() => jumpToDay(7)}
                  onToast={showToast}
                />
              )}
            </main>

            <BottomNav
              activeTab={state.activeTab}
              onChange={setActiveTab}
              mercyAlert={state.missedDayActive && state.karan.status === 'pending'}
              recapUnlocked={state.day >= 7}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {state.toast && (
          <motion.div
            key={state.toast.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            role="status"
            className="pointer-events-none fixed md:absolute bottom-24 left-4 right-4 z-50 mx-auto max-w-[360px] rounded-2xl border px-3.5 py-2.5 text-center text-xs font-bold shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
            style={{
              backgroundColor: '#131814',
              borderColor: state.toast.tone === 'coral' ? 'rgba(255,107,53,0.55)' : 'rgba(163,255,18,0.55)',
              color: state.toast.tone === 'coral' ? '#FF6B35' : '#A3FF12',
            }}
          >
            {state.toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      <CheckInSheet
        open={checkInOpen}
        onClose={() => setCheckInOpen(false)}
        dayPlan={currentDayPlan}
        demoTickAllSignal={demoTickAllSignal}
        onSubmit={(payload) => {
          submitWorkoutCheckIn(payload)
          setConfettiCount((c) => c + 1)
        }}
      />

      <PassBatonSheet
        open={batonOpen}
        onClose={() => setBatonOpen(false)}
        friends={state.friends}
        rescueTokens={state.rescueTokens}
        lastRescuerId={state.lastRescuerId}
        onSend={(payload) => {
          if (passTheBaton(payload)) setConfettiCount((c) => c + 1)
        }}
      />

      <DemoPanelSheet
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        day={state.day}
        rescueTokens={state.rescueTokens}
        onReset={resetDemo}
        onSimulateMissedDay={simulateMissedDay}
        onJumpToDay2={() => jumpToDay(2)}
        onJumpToDay7={() => jumpToDay(7)}
        onDemoTickAllSets={handleDemoTickAllSets}
        onOpenOnboarding={openOnboardingEdit}
        onOpenInvite={openInviteSheet}
      />
    </PhoneShell>
  )
}
