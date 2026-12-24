import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, Copy, Share2, Sparkles, UserCheck, Users } from 'lucide-react'
import { POD_META } from '../data/podSeed'

export function InviteView({ inviteJoined, onToggleFriendJoined, onEnterPod, onBack, onToast }) {
  const [copied, setCopied] = useState(false)
  const shareUrl = `${window.location.origin}/${POD_META.invitePath}`
  const shareText = `Join my 3-person gym pod "${POD_META.name}" on Tether (${POD_META.tagline}). Code: ${POD_META.code}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`)
      setCopied(true)
      onToast('Pod invite link copied!')
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      onToast(`Share code: ${POD_META.code}`)
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Tether · ${POD_META.name}`,
          text: shareText,
          url: shareUrl,
        })
        return
      } catch {
        // User dismissed native share; fall back to copy confirmation.
      }
    }
    handleCopy()
  }

  const slots = [
    { id: 'karan', name: 'Karan (You)', initials: 'KA', accent: '#A3FF12', joined: true, fixed: true, note: 'Pod host' },
    {
      id: 'priya',
      name: 'Priya',
      initials: 'PR',
      accent: '#A3FF12',
      joined: Boolean(inviteJoined.priya),
      fixed: false,
      note: 'Simulated friend',
    },
    {
      id: 'aarav',
      name: 'Aarav',
      initials: 'AA',
      accent: '#FF6B35',
      joined: Boolean(inviteJoined.aarav),
      fixed: false,
      note: 'Simulated friend',
    },
  ]

  const joinedCount = slots.filter((s) => s.joined).length

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto phone-scroll px-5 pt-5 md:pt-4 pb-6">
        <div className="flex items-center justify-between mb-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(255,255,255,0.08)] bg-[#131814] px-3 py-1.5 text-xs font-semibold text-[#9CA3AF] hover:text-[#F4F6F4] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Plan
          </button>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(163,255,18,0.28)] bg-[rgba(163,255,18,0.10)] px-3 py-1 text-[11px] font-bold text-[#A3FF12]">
            <Users className="h-3 w-3" />
            {joinedCount}/3 in pod
          </span>
        </div>

        <h1 className="text-[26px] font-extrabold tracking-tight text-[#F4F6F4] leading-[1.12]">
          Invite your pod
        </h1>
        <p className="text-sm text-[#9CA3AF] mt-2 leading-relaxed">
          Drop this code into your group chat to fill <span className="text-[#F4F6F4] font-semibold">{POD_META.name}</span>.
          Everyone follows their own beginner level—zero weight comparisons.
        </p>

        <div className="mt-5 rounded-3xl border border-[rgba(255,255,255,0.10)] bg-[#131814] p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">Shareable pod code</p>
          <div className="mt-2 flex items-center justify-between gap-2 rounded-2xl bg-[#0A0D0B] border border-[rgba(255,255,255,0.08)] px-4 py-3">
            <span className="text-2xl font-extrabold tracking-[0.16em] text-[#A3FF12] tabular-nums">
              {POD_META.code}
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#181F1A] border border-[rgba(255,255,255,0.10)] px-3 py-2 text-xs font-semibold text-[#F4F6F4] cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#A3FF12]" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </motion.button>
          </div>

          <p className="mt-2.5 text-[11px] text-[#9CA3AF] truncate">{shareUrl}</p>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={handleShare}
            className="btn-surface w-full min-h-[44px] mt-3 rounded-2xl flex items-center justify-center gap-2 text-xs cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5 text-[#A3FF12]" />
            Share invite link
          </motion.button>
        </div>

        <section className="mt-6">
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F4F6F4]">Pod Slots</h2>
            <span className="text-[10px] font-semibold text-[#9CA3AF]">Simulated join toggle</span>
          </div>

          <div className="space-y-2.5">
            {slots.map((slot) => (
              <div
                key={slot.id}
                className="flex items-center justify-between gap-3 rounded-2xl border bg-[#131814] p-3.5"
                style={{
                  borderColor: slot.joined ? 'rgba(163,255,18,0.28)' : 'rgba(255,255,255,0.08)',
                }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="h-11 w-11 rounded-2xl flex items-center justify-center text-sm font-extrabold shrink-0"
                    style={{
                      backgroundColor: slot.joined ? `${slot.accent}22` : '#181F1A',
                      color: slot.joined ? slot.accent : '#9CA3AF',
                      border: slot.joined ? `1px solid ${slot.accent}55` : '1px dashed rgba(255,255,255,0.16)',
                    }}
                  >
                    {slot.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#F4F6F4] flex items-center gap-1.5">
                      {slot.name}
                      {slot.joined && <UserCheck className="h-3.5 w-3.5 text-[#A3FF12]" />}
                    </p>
                    <p className="text-xs text-[#9CA3AF]">{slot.joined ? `Joined · ${slot.note}` : `Waiting · ${slot.note}`}</p>
                  </div>
                </div>

                {!slot.fixed && (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => onToggleFriendJoined(slot.id, !slot.joined)}
                    className="rounded-xl px-3 py-2 text-[11px] font-bold shrink-0 cursor-pointer transition-colors"
                    style={{
                      backgroundColor: slot.joined ? 'rgba(255,255,255,0.06)' : '#FF6B35',
                      color: slot.joined ? '#9CA3AF' : '#0A0D0B',
                    }}
                  >
                    {slot.joined ? 'Undo' : 'Simulate join'}
                  </motion.button>
                )}
              </div>
            ))}
          </div>

          {joinedCount === 3 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-2xl border border-[rgba(163,255,18,0.3)] bg-[rgba(163,255,18,0.10)] p-3.5 flex items-start gap-2.5"
            >
              <Sparkles className="h-4 w-4 text-[#A3FF12] mt-0.5 shrink-0" />
              <p className="text-xs text-[#F4F6F4] leading-relaxed">
                <strong>{POD_META.name}</strong> is locked in (3/3). Both simulated friends already finished today’s plan
                so you can test the 67% → 100% ring right away.
              </p>
            </motion.div>
          )}
        </section>
      </div>

      <div className="shrink-0 border-t border-[rgba(255,255,255,0.08)] bg-[#0A0D0B]/95 backdrop-blur-md px-5 py-4">
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={onEnterPod}
          className="btn-lime w-full min-h-[52px] rounded-2xl flex items-center justify-center gap-2 text-sm cursor-pointer"
        >
          {joinedCount === 3 ? `Enter ${POD_META.name}` : 'Simulate friends & enter pod'}
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </div>
    </div>
  )
}
