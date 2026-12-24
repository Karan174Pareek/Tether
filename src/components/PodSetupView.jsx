import { useState } from 'react'
import { motion } from 'motion/react'
import { AlertCircle, ArrowRight, Loader2, LogOut, Plus, Users } from 'lucide-react'
import { POD_META } from '../data/podSeed'

export function PodSetupView({ onCreatePod, onJoinPod, onSignOut }) {
  const [tab, setTab] = useState('create') // 'create' | 'join'
  const [podName, setPodName] = useState('')
  const [joinCode, setJoinCode] = useState('')
  const [timezone, setTimezone] = useState(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata'
  )
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)

  const handleCreate = async (e) => {
    e.preventDefault()
    setError(null)
    if (podName.trim().length < 2) {
      setError('Give your pod a name (2+ characters).')
      return
    }
    setBusy(true)
    try {
      await onCreatePod(podName.trim(), timezone)
    } catch (err) {
      setError(err?.message || 'Could not create pod.')
    } finally {
      setBusy(false)
    }
  }

  const handleJoin = async (e) => {
    e.preventDefault()
    setError(null)
    if (joinCode.trim().length < 4) {
      setError('Enter the invite code your friend shared (e.g. IRON-8K2P).')
      return
    }
    setBusy(true)
    try {
      await onJoinPod(joinCode.trim().toUpperCase())
    } catch (err) {
      setError(err?.message || 'Could not join pod.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex-1 flex flex-col overflow-y-auto phone-scroll px-5 pt-6 md:pt-4 pb-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A3FF12]">Tether</p>
          <p className="text-xs text-[#9CA3AF] mt-0.5">{POD_META.tagline}</p>
        </div>
        <button
          type="button"
          onClick={onSignOut}
          className="inline-flex items-center gap-1 rounded-full border border-[rgba(255,255,255,0.08)] bg-[#131814] px-3 py-1.5 text-[11px] font-semibold text-[#9CA3AF] hover:text-[#F4F6F4] cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign out
        </button>
      </div>

      <h1 className="text-[26px] font-extrabold tracking-tight text-[#F4F6F4] leading-[1.12]">
        Start or join your 3-person pod
      </h1>
      <p className="text-sm text-[#9CA3AF] mt-2 leading-relaxed">
        One pod per user, max 3 friends. Invite 2 friends later — no fake accounts here.
      </p>

      <div className="mt-5 rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[#131814] p-4">
        <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[#0A0D0B] p-1 border border-[rgba(255,255,255,0.06)] mb-4">
          <button
            type="button"
            onClick={() => {
              setTab('create')
              setError(null)
            }}
            className="min-h-[40px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            style={{
              backgroundColor: tab === 'create' ? '#181F1A' : 'transparent',
              color: tab === 'create' ? '#F4F6F4' : '#9CA3AF',
            }}
          >
            <Plus className="h-3.5 w-3.5 text-[#A3FF12]" />
            Create pod
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('join')
              setError(null)
            }}
            className="min-h-[40px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            style={{
              backgroundColor: tab === 'join' ? '#181F1A' : 'transparent',
              color: tab === 'join' ? '#F4F6F4' : '#9CA3AF',
            }}
          >
            <Users className="h-3.5 w-3.5 text-[#FF6B35]" />
            Join with code
          </button>
        </div>

        {tab === 'create' ? (
          <form onSubmit={handleCreate} className="space-y-3" noValidate>
            <div>
              <label htmlFor="pod-name" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF] mb-1.5">
                Pod name
              </label>
              <input
                id="pod-name"
                type="text"
                value={podName}
                onChange={(e) => setPodName(e.target.value)}
                placeholder="e.g. 3AM Iron Club"
                maxLength={40}
                className="w-full min-h-[46px] rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[#0A0D0B] px-3.5 text-sm text-[#F4F6F4]"
              />
            </div>

            <div>
              <label htmlFor="pod-tz" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF] mb-1.5">
                Pod timezone (for daily resets)
              </label>
              <input
                id="pod-tz"
                type="text"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full min-h-[44px] rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[#0A0D0B] px-3.5 text-xs text-[#F4F6F4]"
              />
            </div>

            {error && (
              <div role="alert" className="rounded-2xl border border-[rgba(255,107,53,0.4)] bg-[rgba(255,107,53,0.10)] p-3 flex items-start gap-2 text-xs text-[#F4F6F4]">
                <AlertCircle className="h-4 w-4 text-[#FF6B35] shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              disabled={busy}
              className="btn-lime w-full min-h-[50px] rounded-2xl flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Create my pod <ArrowRight className="h-4 w-4" /></>}
            </motion.button>
          </form>
        ) : (
          <form onSubmit={handleJoin} className="space-y-3" noValidate>
            <div>
              <label htmlFor="join-code" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF] mb-1.5">
                Invite code
              </label>
              <input
                id="join-code"
                type="text"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                placeholder="IRON-XXXX"
                maxLength={12}
                className="w-full min-h-[46px] rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[#0A0D0B] px-3.5 text-base font-bold tracking-[0.14em] text-[#A3FF12]"
              />
            </div>

            {error && (
              <div role="alert" className="rounded-2xl border border-[rgba(255,107,53,0.4)] bg-[rgba(255,107,53,0.10)] p-3 flex items-start gap-2 text-xs text-[#F4F6F4]">
                <AlertCircle className="h-4 w-4 text-[#FF6B35] shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              disabled={busy}
              className="btn-lime w-full min-h-[50px] rounded-2xl flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Join pod <ArrowRight className="h-4 w-4" /></>}
            </motion.button>
          </form>
        )}
      </div>
    </div>
  )
}
