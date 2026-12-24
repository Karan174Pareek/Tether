import { useState } from 'react'
import { motion } from 'motion/react'
import { Check, Copy, Share2, Users } from 'lucide-react'
import { BottomSheet } from './BottomSheet'
import { getInitials } from '../utils/invite'

export function RealInviteSheet({ open, onClose, pod, members, onToast }) {
  const [copied, setCopied] = useState(false)
  if (!pod) return null

  const shareUrl = `${window.location.origin}/?pod=${encodeURIComponent(pod.invite_code)}`
  const shareText = `Join my 3-person gym pod "${pod.name}" on Tether (Never walk into the gym alone). Code: ${pod.invite_code}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`)
      setCopied(true)
      onToast('Real invite link copied!')
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      onToast(`Share code: ${pod.invite_code}`)
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Tether · ${pod.name}`,
          text: shareText,
          url: shareUrl,
        })
        return
      } catch {
        // Fallback to copy.
      }
    }
    handleCopy()
  }

  const slotsLeft = Math.max(0, 3 - members.length)

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Invite your friends"
      subtitle={`${members.length}/3 spots filled · real database invite`}
      accent="lime"
    >
      <div className="space-y-4">
        <div className="rounded-3xl border border-[rgba(255,255,255,0.10)] bg-[#0A0D0B] p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">Real pod invite code</p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="text-2xl font-extrabold tracking-[0.14em] text-[#A3FF12] tabular-nums">
              {pod.invite_code}
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={handleCopy}
              className="btn-surface rounded-xl px-3 py-2 text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#A3FF12]" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </motion.button>
          </div>
          <p className="mt-2 text-[11px] text-[#9CA3AF] break-all">{shareUrl}</p>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={handleShare}
            className="btn-lime w-full min-h-[46px] mt-3 rounded-2xl flex items-center justify-center gap-2 text-xs cursor-pointer"
          >
            <Share2 className="h-4 w-4" />
            Share invite link
          </motion.button>
        </div>

        <section>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F4F6F4] mb-2">
            Members ({members.length}/3)
          </p>
          <div className="space-y-2">
            {members.map((m) => (
              <div
                key={m.user_id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[rgba(163,255,18,0.22)] bg-[#0A0D0B] p-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="h-9 w-9 rounded-xl bg-[#A3FF12]/16 text-[#A3FF12] flex items-center justify-center text-xs font-extrabold">
                    {getInitials(m.profiles?.display_name)}
                  </div>
                  <p className="text-sm font-bold text-[#F4F6F4] truncate">
                    {m.profiles?.display_name || 'Member'}
                  </p>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#9CA3AF]">
                  {m.role}
                </span>
              </div>
            ))}

            {Array.from({ length: slotsLeft }).map((_, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 rounded-2xl border border-dashed border-[rgba(255,255,255,0.14)] bg-[#0A0D0B]/60 p-3 text-xs text-[#9CA3AF]"
              >
                <Users className="h-4 w-4 shrink-0" />
                Waiting for a real friend to join with the link above
              </div>
            ))}
          </div>
        </section>

        <p className="text-[11px] text-[#9CA3AF] leading-relaxed">
          When a new friend opens your link and signs up, they land directly in <strong>{pod.name}</strong>. Max 3 members is enforced by Postgres.
        </p>
      </div>
    </BottomSheet>
  )
}
