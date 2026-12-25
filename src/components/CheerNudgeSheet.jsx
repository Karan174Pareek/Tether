import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { AlertCircle, Check, Loader2, Send } from 'lucide-react'
import { NUDGE_PRESETS } from '../data/plans'
import { getInitials } from '../utils/invite'
import { BottomSheet } from './BottomSheet'

export function CheerNudgeSheet({ open, onClose, friends, nudgedFriendIdsToday, onSend }) {
  const firstAvailable = friends.find((f) => !nudgedFriendIdsToday.has(f.user_id)) || friends[0]
  const [friendId, setFriendId] = useState(firstAvailable?.user_id || '')
  const [presetId, setPresetId] = useState(NUDGE_PRESETS[0].id)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!open) return
    setError(null)
    const next = friends.find((f) => !nudgedFriendIdsToday.has(f.user_id)) || friends[0]
    setFriendId(next?.user_id || '')
  }, [open, friends, nudgedFriendIdsToday])

  const selectedFriend = friends.find((f) => f.user_id === friendId) || null
  const alreadyNudged = selectedFriend ? nudgedFriendIdsToday.has(selectedFriend.user_id) : false

  const handleSend = async () => {
    if (!selectedFriend || alreadyNudged) return
    setSending(true)
    setError(null)
    try {
      await onSend({ toUserId: selectedFriend.user_id, presetId })
      onClose()
    } catch (err) {
      setError(err?.message || 'Could not send cheer right now.')
    } finally {
      setSending(false)
    }
  }

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Cheer or Nudge"
      subtitle="Friendly presets · max 1 per friend per day"
      accent="lime"
    >
      <div className="space-y-4">
        <section>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F4F6F4] mb-2">1. Pick a pod mate</p>
          {friends.length === 0 ? (
            <p className="text-xs text-[#9CA3AF]">Invite a friend to your pod first.</p>
          ) : (
            <div className="grid grid-cols-1 gap-2">
              {friends.map((f) => {
                const done = nudgedFriendIdsToday.has(f.user_id)
                const active = selectedFriend?.user_id === f.user_id
                return (
                  <button
                    key={f.user_id}
                    type="button"
                    disabled={done}
                    onClick={() => setFriendId(f.user_id)}
                    className="flex items-center justify-between gap-2.5 rounded-2xl p-3 text-left"
                    style={{
                      backgroundColor: active && !done ? 'rgba(163,255,18,0.10)' : '#0A0D0B',
                      border: active && !done ? '1px solid #A3FF12' : '1px solid rgba(255,255,255,0.08)',
                      opacity: done ? 0.55 : 1,
                      cursor: done ? 'not-allowed' : 'pointer',
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="h-9 w-9 rounded-xl bg-[#A3FF12]/16 text-[#A3FF12] flex items-center justify-center text-xs font-extrabold">
                        {getInitials(f.profiles?.display_name)}
                      </div>
                      <span className="text-xs font-bold text-[#F4F6F4] truncate">
                        {f.profiles?.display_name || 'Friend'}
                      </span>
                    </div>
                    {done && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#A3FF12]">
                        <Check className="h-3 w-3" />
                        Sent today
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </section>

        <section>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F4F6F4] mb-2">2. Choose a message</p>
          <div className="space-y-2">
            {NUDGE_PRESETS.map((p) => {
              const active = presetId === p.id
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPresetId(p.id)}
                  className="w-full flex items-center gap-2.5 rounded-2xl px-3.5 py-3 text-left text-xs font-semibold cursor-pointer"
                  style={{
                    backgroundColor: active ? 'rgba(163,255,18,0.10)' : '#0A0D0B',
                    border: active ? '1px solid #A3FF12' : '1px solid rgba(255,255,255,0.08)',
                    color: '#F4F6F4',
                  }}
                >
                  <span className="text-base">{p.emoji}</span>
                  <span>{p.text}</span>
                </button>
              )
            })}
          </div>
        </section>

        {error && (
          <div role="alert" className="rounded-2xl border border-[rgba(255,107,53,0.4)] bg-[rgba(255,107,53,0.10)] p-3 flex items-start gap-2 text-xs text-[#F4F6F4]">
            <AlertCircle className="h-4 w-4 text-[#FF6B35] shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          disabled={sending || !selectedFriend || alreadyNudged}
          onClick={handleSend}
          className="btn-lime w-full min-h-[50px] rounded-2xl flex items-center justify-center gap-2 text-sm cursor-pointer"
        >
          {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          {alreadyNudged
            ? 'Already cheered today'
            : `Send cheer to ${selectedFriend?.profiles?.display_name || 'friend'}`}
        </motion.button>
      </div>
    </BottomSheet>
  )
}
