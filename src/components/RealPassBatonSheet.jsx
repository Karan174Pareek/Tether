import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { AlertCircle, Award, Loader2, Send, ShieldAlert } from 'lucide-react'
import { RESCUE_REASONS } from '../data/plans'
import { getInitials } from '../utils/invite'
import { BottomSheet } from './BottomSheet'

export function RealPassBatonSheet({
  open,
  onClose,
  podName,
  friends,
  rescueTokens,
  lastRescuerId,
  onSend,
}) {
  const firstEligible = friends.find((f) => f.user_id !== lastRescuerId) || friends[0]
  const [reasonId, setReasonId] = useState('exhausted')
  const [friendId, setFriendId] = useState(firstEligible?.user_id || '')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!open) return
    setError(null)
    if (!friendId || friendId === lastRescuerId) {
      const alt = friends.find((f) => f.user_id !== lastRescuerId)
      setFriendId(alt?.user_id || '')
    }
  }, [open, lastRescuerId, friendId, friends])

  const reason = RESCUE_REASONS.find((r) => r.id === reasonId) || RESCUE_REASONS[0]
  const friend = friends.find((f) => f.user_id === friendId) || null
  const outOfTokens = rescueTokens <= 0
  const selectedIsLocked = Boolean(lastRescuerId && friend?.user_id === lastRescuerId)

  const handleSend = async () => {
    if (!friend || outOfTokens || selectedIsLocked) return
    setSending(true)
    setError(null)
    try {
      await onSend({ toUserId: friend.user_id, reasonId })
      onClose()
    } catch (err) {
      setError(err?.message || 'Could not send request.')
    } finally {
      setSending(false)
    }
  }

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Pass the Baton"
      subtitle={`${rescueTokens} of 2 weekly rescue tokens left`}
      accent="coral"
    >
      <div className="space-y-4">
        <div className="rounded-2xl border border-[rgba(255,107,53,0.28)] bg-[rgba(255,107,53,0.10)] px-3.5 py-2.5 flex items-center gap-2 text-xs text-[#F4F6F4]">
          <Award className="h-4 w-4 text-[#FF6B35] shrink-0" />
          <span>
            Friend must <strong>accept</strong> (token spent only on accept) and complete <strong>1 bonus set</strong> before the ring updates.
          </span>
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
                  className="rounded-2xl py-3 px-2 flex flex-col items-center gap-1 cursor-pointer"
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
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F4F6F4] mb-2">2. Ask a pod friend</p>
          {friends.length === 0 ? (
            <p className="text-xs text-[#9CA3AF]">Invite at least one friend to your pod first.</p>
          ) : (
            <div className="grid grid-cols-1 gap-2">
              {friends.map((f) => {
                const locked = Boolean(lastRescuerId && f.user_id === lastRescuerId)
                const active = friend?.user_id === f.user_id && !locked
                return (
                  <button
                    key={f.user_id}
                    type="button"
                    disabled={locked}
                    onClick={() => setFriendId(f.user_id)}
                    className="flex items-center gap-2.5 rounded-2xl p-3 text-left"
                    style={{
                      backgroundColor: active ? 'rgba(163,255,18,0.10)' : '#0A0D0B',
                      border: active ? '1px solid #A3FF12' : '1px solid rgba(255,255,255,0.08)',
                      opacity: locked ? 0.5 : 1,
                      cursor: locked ? 'not-allowed' : 'pointer',
                    }}
                  >
                    <div className="h-9 w-9 rounded-xl bg-[#A3FF12]/16 text-[#A3FF12] flex items-center justify-center text-xs font-extrabold">
                      {getInitials(f.profiles?.display_name)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#F4F6F4]">{f.profiles?.display_name || 'Friend'}</p>
                      <p className="text-[10px] text-[#9CA3AF]">
                        {locked ? 'Rescued you last time · rotate next' : 'Eligible to rescue today'}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </section>

        {friend && !selectedIsLocked && (
          <div className="rounded-2xl border border-[rgba(255,107,53,0.34)] bg-[#0A0D0B] p-3.5">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF6B35]">
              SOS · {podName}
            </p>
            <p className="text-sm font-extrabold text-[#F4F6F4] mt-1">
              {friend.profiles?.display_name}, save the ring! {reason.headline}
            </p>
            <p className="text-xs text-[#9CA3AF] mt-1">{reason.cardLine}</p>
          </div>
        )}

        {error && (
          <div role="alert" className="rounded-2xl border border-[rgba(255,107,53,0.4)] bg-[rgba(255,107,53,0.10)] p-3 flex items-start gap-2 text-xs text-[#F4F6F4]">
            <AlertCircle className="h-4 w-4 text-[#FF6B35] shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {outOfTokens ? (
          <div className="rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[#0A0D0B] p-3.5 flex items-center gap-2.5 text-xs text-[#9CA3AF]">
            <ShieldAlert className="h-4 w-4 text-[#FF6B35] shrink-0" />
            Both weekly tokens used (enforced on server). Try a 5-min Mercy walk/stretch instead.
          </div>
        ) : (
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            disabled={sending || !friend || selectedIsLocked}
            onClick={handleSend}
            className="btn-coral w-full min-h-[50px] rounded-2xl flex items-center justify-center gap-2 text-sm cursor-pointer"
          >
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            Send request to {friend?.profiles?.display_name || 'friend'}
          </motion.button>
        )}
      </div>
    </BottomSheet>
  )
}
