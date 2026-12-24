import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Award, Send, ShieldAlert } from 'lucide-react'
import { RESCUE_REASONS } from '../data/plans'
import { POD_META } from '../data/podSeed'
import { BottomSheet } from './BottomSheet'

export function PassBatonSheet({ open, onClose, friends, rescueTokens, lastRescuerId, onSend }) {
  const firstEligible = friends.find((f) => f.id !== lastRescuerId) || friends[0]
  const [reasonId, setReasonId] = useState('exhausted')
  const [friendId, setFriendId] = useState(firstEligible?.id || 'priya')

  useEffect(() => {
    if (!open) return
    if (friendId === lastRescuerId) {
      const alt = friends.find((f) => f.id !== lastRescuerId)
      if (alt) setFriendId(alt.id)
    }
  }, [open, lastRescuerId, friendId, friends])

  const reason = RESCUE_REASONS.find((r) => r.id === reasonId) || RESCUE_REASONS[0]
  const friend = friends.find((f) => f.id === friendId) || firstEligible
  const outOfTokens = rescueTokens <= 0
  const selectedIsLocked = Boolean(lastRescuerId && friend?.id === lastRescuerId)

  const handleSend = () => {
    if (outOfTokens || selectedIsLocked) return
    onSend({ reasonId, friendId: friend.id })
    onClose()
  }

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Pass the Baton"
      subtitle={`${rescueTokens} of 2 rescue tokens left this week`}
      accent="coral"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between rounded-2xl border border-[rgba(255,107,53,0.28)] bg-[rgba(255,107,53,0.10)] px-3.5 py-2.5">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-[#FF6B35]" />
            <span className="text-xs font-semibold text-[#F4F6F4]">
              Rescuing friend does <strong>1 bonus set</strong> → earns <strong>Clutch Saver</strong>
            </span>
          </div>
          <div className="flex items-center gap-1" aria-label={`${rescueTokens} tokens left`}>
            {[0, 1].map((idx) => (
              <span
                key={idx}
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: idx < rescueTokens ? '#FF6B35' : 'rgba(255,255,255,0.16)',
                }}
              />
            ))}
          </div>
        </div>

        <section>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F4F6F4] mb-2">1. Pick a reason</p>
          <div className="grid grid-cols-3 gap-2">
            {RESCUE_REASONS.map((item) => {
              const active = reasonId === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setReasonId(item.id)}
                  aria-pressed={active}
                  className="rounded-2xl py-3 px-2 flex flex-col items-center gap-1 transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'rgba(255,107,53,0.14)' : '#0A0D0B',
                    border: active ? '1px solid #FF6B35' : '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <span className="text-xl">{item.emoji}</span>
                  <span className="text-xs font-bold text-[#F4F6F4]">{item.label}</span>
                </button>
              )
            })}
          </div>
        </section>

        <section>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F4F6F4] mb-2">2. Choose your rescuer</p>
          <div className="grid grid-cols-2 gap-2">
            {friends.map((f) => {
              const locked = Boolean(lastRescuerId && f.id === lastRescuerId)
              const active = friend?.id === f.id && !locked
              return (
                <button
                  key={f.id}
                  type="button"
                  disabled={locked}
                  onClick={() => setFriendId(f.id)}
                  aria-pressed={active}
                  className="flex items-center gap-2.5 rounded-2xl p-3 text-left transition-colors"
                  style={{
                    backgroundColor: active ? 'rgba(163,255,18,0.10)' : '#0A0D0B',
                    border: active ? '1px solid #A3FF12' : '1px solid rgba(255,255,255,0.08)',
                    opacity: locked ? 0.5 : 1,
                    cursor: locked ? 'not-allowed' : 'pointer',
                  }}
                >
                  <div
                    className="h-9 w-9 rounded-xl flex items-center justify-center text-xs font-extrabold shrink-0"
                    style={{ backgroundColor: `${f.accent}22`, color: f.accent }}
                  >
                    {f.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#F4F6F4]">{f.name}</p>
                    <p className="text-[10px] text-[#9CA3AF] truncate">
                      {locked ? 'Just saved you · rotate' : `${f.clutchSaves} saves so far`}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </section>

        <section>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F4F6F4] mb-2">3. Rescue card preview</p>
          <motion.div
            key={`${reasonId}-${friend?.id}`}
            initial={{ scale: 0.97, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="rounded-3xl border border-[rgba(255,107,53,0.38)] bg-[#0A0D0B] p-4 relative overflow-hidden"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF6B35]">
                SOS · {POD_META.name}
              </span>
              <span className="text-lg">{reason.emoji}</span>
            </div>
            <p className="text-base font-extrabold text-[#F4F6F4] mt-2">
              {friend?.name}, save the ring! {reason.headline}
            </p>
            <p className="text-xs text-[#9CA3AF] mt-1 leading-relaxed">{reason.cardLine}</p>

            <div className="mt-3 pt-3 border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between text-[11px]">
              <span className="font-semibold text-[#F4F6F4]">Cover needed: 1 bonus set</span>
              <span className="rounded-full bg-[rgba(163,255,18,0.14)] px-2.5 py-0.5 text-[10px] font-bold text-[#A3FF12]">
                Clutch Saver badge
              </span>
            </div>
          </motion.div>
        </section>

        <p className="text-[11px] text-[#9CA3AF] leading-relaxed px-1">
          Fairness rule: 2 tokens/week, and the same friend cannot be asked to rescue twice in a row.
        </p>

        {outOfTokens ? (
          <div className="rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[#0A0D0B] p-3.5 flex items-center gap-2.5 text-xs text-[#9CA3AF]">
            <ShieldAlert className="h-4 w-4 text-[#FF6B35] shrink-0" />
            Both rescue tokens used this week. Use a 5-min Mercy walk/stretch instead or reset from Demo Panel.
          </div>
        ) : (
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            disabled={selectedIsLocked}
            onClick={handleSend}
            className="btn-coral w-full min-h-[52px] rounded-2xl flex items-center justify-center gap-2 text-sm cursor-pointer"
          >
            <Send className="h-4 w-4" />
            Send Rescue Card to {friend?.name} (1 token)
          </motion.button>
        )}
      </div>
    </BottomSheet>
  )
}
