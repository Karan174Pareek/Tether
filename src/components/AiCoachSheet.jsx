import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { AlertCircle, Loader2, Send, ShieldCheck, Sparkles } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { BottomSheet } from './BottomSheet'

export function AiCoachSheet({ open, onClose, initialExerciseName = '', isDemo = false }) {
  const [exerciseName, setExerciseName] = useState(initialExerciseName)
  const [question, setQuestion] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [answer, setAnswer] = useState(null)
  const [remaining, setRemaining] = useState(null)

  useEffect(() => {
    if (open) {
      setExerciseName(initialExerciseName || '')
      setError(null)
    }
  }, [open, initialExerciseName])

  const handleAsk = async (e) => {
    e.preventDefault()
    if (isDemo) return
    setError(null)
    const cleanQ = question.trim()
    if (cleanQ.length < 3) {
      setError('Type a short question (at least 3 characters).')
      return
    }

    setLoading(true)
    setAnswer(null)
    try {
      const { data: sessionData } = await supabase.auth.getSession()
      const token = sessionData?.session?.access_token
      if (!token) {
        setError('Please sign in again to ask the AI Coach.')
        return
      }

      const response = await fetch('/api/coach', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          question: cleanQ,
          exerciseName: exerciseName.trim() || 'General beginner gym move',
        }),
      })

      const payload = await response.json().catch(() => ({}))
      if (typeof payload.remaining === 'number') {
        setRemaining(payload.remaining)
      }
      if (!response.ok) {
        setError(payload.error || 'AI Coach is unavailable right now. Please try again.')
        return
      }

      setAnswer(payload.answer || 'No reply received.')
      setQuestion('')
    } catch {
      setError('Could not reach /api/coach. Make sure you are online and deployed with GEMINI_API_KEY.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="AI Exercise Coach"
      subtitle={
        remaining !== null
          ? `AI-generated · ${remaining}/10 questions left today`
          : 'AI-generated · max 10 questions/day'
      }
      accent="lime"
    >
      <div className="space-y-4">
        <div className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[#0A0D0B] p-3 flex items-start gap-2.5 text-[11px] text-[#9CA3AF] leading-relaxed">
          <ShieldCheck className="h-4 w-4 text-[#A3FF12] shrink-0 mt-0.5" />
          <span>
            Sends <strong className="text-[#F4F6F4]">only</strong> your question and exercise name (never your name,
            email, or snaps). No medical or diet advice — stop and ask a trainer or doctor for any pain or injury.
          </span>
        </div>

        {isDemo ? (
          <div className="rounded-2xl border border-[rgba(255,107,53,0.35)] bg-[rgba(255,107,53,0.10)] p-3.5 text-xs text-[#F4F6F4] leading-relaxed">
            AI Coach requires a signed-in account so the free Gemini quota (`10/day`) stays protected. Sign in to use{' '}
            <code className="text-[#A3FF12]">/api/coach</code>.
          </div>
        ) : (
          <form onSubmit={handleAsk} className="space-y-3">
            <div>
              <label htmlFor="coach-ex" className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF] mb-1">
                Exercise (optional)
              </label>
              <input
                id="coach-ex"
                type="text"
                value={exerciseName}
                onChange={(e) => setExerciseName(e.target.value)}
                placeholder="e.g. Goblet Squat"
                maxLength={80}
                className="w-full min-h-[42px] rounded-xl border border-[rgba(255,255,255,0.10)] bg-[#0A0D0B] px-3 text-xs text-[#F4F6F4]"
              />
            </div>

            <div>
              <label htmlFor="coach-q" className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF] mb-1">
                Your beginner question
              </label>
              <textarea
                id="coach-q"
                rows={3}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="e.g. Where should I look during a goblet squat?"
                maxLength={400}
                className="w-full rounded-xl border border-[rgba(255,255,255,0.10)] bg-[#0A0D0B] px-3 py-2.5 text-xs text-[#F4F6F4] resize-none"
              />
            </div>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              disabled={loading}
              className="btn-lime w-full min-h-[48px] rounded-2xl flex items-center justify-center gap-2 text-xs cursor-pointer"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {loading ? 'Asking AI Coach…' : 'Ask AI Coach'}
            </motion.button>
          </form>
        )}

        {error && (
          <div role="alert" className="rounded-2xl border border-[rgba(255,107,53,0.4)] bg-[rgba(255,107,53,0.10)] p-3 flex items-start gap-2 text-xs text-[#F4F6F4]">
            <AlertCircle className="h-4 w-4 text-[#FF6B35] shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {answer && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-[rgba(163,255,18,0.34)] bg-[#0A0D0B] p-4 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[rgba(163,255,18,0.16)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#A3FF12]">
                <Sparkles className="h-3 w-3" />
                AI-generated
              </span>
              {remaining !== null && (
                <span className="text-[10px] text-[#9CA3AF] tabular-nums">{remaining}/10 left today</span>
              )}
            </div>
            <p className="text-xs text-[#F4F6F4] leading-relaxed whitespace-pre-wrap">{answer}</p>
          </motion.div>
        )}
      </div>
    </BottomSheet>
  )
}
