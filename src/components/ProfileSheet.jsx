import { useState } from 'react'
import { motion } from 'motion/react'
import { Calendar, CheckCircle2, KeyRound, LogOut, Trash2 } from 'lucide-react'
import { BottomSheet } from './BottomSheet'
import { getInitials } from '../utils/invite'

export function ProfileSheet({
  open,
  onClose,
  profile,
  email,
  plan,
  mySnaps,
  onUpdateName,
  onEditPlan,
  onChangePassword,
  onDeleteSnap,
  onSignOut,
  onDeleteAccount,
}) {
  const [nameInput, setNameInput] = useState(profile?.display_name || '')
  const [newPassword, setNewPassword] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const run = async (fn, successMsg) => {
    setBusy(true)
    setFeedback(null)
    try {
      await fn()
      if (successMsg) setFeedback({ tone: 'lime', text: successMsg })
    } catch (err) {
      setFeedback({ tone: 'coral', text: err?.message || 'Action failed.' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Your Profile"
      subtitle={email || 'Signed-in account'}
      accent="lime"
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[#0A0D0B] p-3.5">
          <div className="h-12 w-12 rounded-2xl bg-[#A3FF12]/20 border border-[#A3FF12]/40 text-[#A3FF12] flex items-center justify-center text-base font-extrabold shrink-0">
            {getInitials(profile?.display_name)}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#F4F6F4] truncate">{profile?.display_name || 'Lifter'}</p>
            <p className="text-[11px] text-[#9CA3AF] truncate">{plan.planName}</p>
          </div>
        </div>

        <section className="space-y-2">
          <label htmlFor="profile-name" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF]">
            Display name
          </label>
          <div className="flex gap-2">
            <input
              id="profile-name"
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder={profile?.display_name || 'Your name'}
              maxLength={40}
              className="flex-1 min-h-[44px] rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[#0A0D0B] px-3.5 text-sm text-[#F4F6F4]"
            />
            <button
              type="button"
              disabled={busy || nameInput.trim().length < 2}
              onClick={() => run(() => onUpdateName(nameInput.trim()), 'Name updated.')}
              className="btn-surface rounded-2xl px-4 text-xs cursor-pointer"
            >
              Save
            </button>
          </div>
        </section>

        <button
          type="button"
          onClick={() => {
            onClose()
            onEditPlan()
          }}
          className="btn-surface w-full min-h-[46px] rounded-2xl flex items-center justify-center gap-2 text-xs cursor-pointer"
        >
          <Calendar className="h-4 w-4 text-[#A3FF12]" />
          Edit onboarding answers & 7-day plan
        </button>

        <section className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[#0A0D0B] p-3.5 space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#F4F6F4] flex items-center gap-1.5">
            <KeyRound className="h-3.5 w-3.5 text-[#A3FF12]" />
            Change password
          </p>
          <div className="flex gap-2">
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password (6+ chars)"
              className="flex-1 min-h-[42px] rounded-xl border border-[rgba(255,255,255,0.10)] bg-[#131814] px-3 text-xs text-[#F4F6F4]"
            />
            <button
              type="button"
              disabled={busy || newPassword.length < 6}
              onClick={() =>
                run(async () => {
                  await onChangePassword(newPassword)
                  setNewPassword('')
                }, 'Password updated.')
              }
              className="btn-surface rounded-xl px-3.5 text-xs cursor-pointer"
            >
              Update
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[#0A0D0B] p-3.5 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#F4F6F4]">
            Your gym snaps ({mySnaps.length})
          </p>
          {mySnaps.length === 0 ? (
            <p className="text-xs text-[#9CA3AF]">No snaps uploaded yet.</p>
          ) : (
            <div className="space-y-1.5">
              {mySnaps.map((snap) => (
                <div key={snap.id} className="flex items-center justify-between gap-2 rounded-xl bg-[#131814] px-3 py-2">
                  <span className="text-xs text-[#F4F6F4] truncate">
                    {snap.pod_date} · Day {snap.plan_day}
                  </span>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => run(() => onDeleteSnap(snap), 'Snap deleted from private storage.')}
                    className="inline-flex items-center gap-1 rounded-lg bg-[rgba(255,107,53,0.14)] px-2.5 py-1 text-[10px] font-bold text-[#FF6B35] cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {feedback && (
          <div
            role="status"
            className="rounded-2xl border px-3 py-2.5 text-xs flex items-center gap-2"
            style={{
              borderColor: feedback.tone === 'coral' ? 'rgba(255,107,53,0.4)' : 'rgba(163,255,18,0.4)',
              backgroundColor: feedback.tone === 'coral' ? 'rgba(255,107,53,0.10)' : 'rgba(163,255,18,0.10)',
              color: feedback.tone === 'coral' ? '#FF6B35' : '#A3FF12',
            }}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{feedback.text}</span>
          </div>
        )}

        <div className="pt-1 space-y-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => run(onSignOut)}
            className="btn-surface w-full min-h-[46px] rounded-2xl flex items-center justify-center gap-2 text-xs cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>

          {!confirmDelete ? (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="w-full rounded-2xl border border-[rgba(255,107,53,0.28)] py-2.5 text-xs font-semibold text-[#FF6B35] hover:bg-[rgba(255,107,53,0.08)] cursor-pointer"
            >
              Delete account & all my data
            </button>
          ) : (
            <div className="rounded-2xl border border-[rgba(255,107,53,0.5)] bg-[rgba(255,107,53,0.12)] p-3 space-y-2">
              <p className="text-xs text-[#F4F6F4] font-semibold">
                Permanently delete your account, check-ins, reactions, and private snaps? This cannot be undone.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="btn-surface min-h-[40px] rounded-xl text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  disabled={busy}
                  onClick={() => run(onDeleteAccount)}
                  className="btn-coral min-h-[40px] rounded-xl text-xs cursor-pointer"
                >
                  Confirm delete
                </motion.button>
              </div>
            </div>
          )}
        </div>
      </div>
    </BottomSheet>
  )
}
