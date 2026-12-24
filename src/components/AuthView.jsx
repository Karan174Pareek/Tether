import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { AlertCircle, ArrowRight, Eye, EyeOff, Loader2, Sparkles, Users } from 'lucide-react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import { POD_META } from '../data/podSeed'

export function AuthView({ pendingInviteCode, onSignIn, onSignUp, onTryDemo }) {
  const [mode, setMode] = useState(pendingInviteCode ? 'signup' : 'signin')
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [invitePreview, setInvitePreview] = useState(null)

  useEffect(() => {
    if (!pendingInviteCode || !isSupabaseConfigured || !supabase) return undefined
    let active = true
    supabase
      .rpc('get_invite_preview', { p_code: pendingInviteCode })
      .then(({ data }) => {
        if (!active) return
        const row = Array.isArray(data) ? data[0] : data
        setInvitePreview(row || null)
      })
      .catch(() => {
        if (active) setInvitePreview(null)
      })
    return () => {
      active = false
    }
  }, [pendingInviteCode])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (!isSupabaseConfigured) {
      setError('Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env to use real accounts, or tap Try Demo below.')
      return
    }
    if (mode === 'signup' && displayName.trim().length < 2) {
      setError('Enter your name (at least 2 characters).')
      return
    }
    if (!email.includes('@')) {
      setError('Enter a valid email address.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setSubmitting(true)
    try {
      if (mode === 'signup') {
        await onSignUp({ email, password, displayName })
      } else {
        await onSignIn({ email, password })
      }
    } catch (err) {
      setError(err?.message || 'Could not authenticate. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex-1 flex flex-col overflow-y-auto phone-scroll px-5 pt-7 md:pt-5 pb-7">
      <div className="mb-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A3FF12]">Tether</p>
        <h1 className="text-[28px] font-extrabold tracking-tight text-[#F4F6F4] leading-[1.1] mt-2">
          {POD_META.tagline}
        </h1>
        <p className="text-sm text-[#9CA3AF] mt-2 leading-relaxed">
          Guided beginner gym workouts with a private pod of 3 friends. Real accounts, zero weight comparisons.
        </p>
      </div>

      {pendingInviteCode && (
        <div className="mb-4 rounded-2xl border border-[rgba(163,255,18,0.34)] bg-[rgba(163,255,18,0.10)] p-3.5 flex items-start gap-2.5">
          <Users className="h-4 w-4 text-[#A3FF12] mt-0.5 shrink-0" />
          <div className="text-xs leading-relaxed">
            <p className="font-bold text-[#F4F6F4]">
              {invitePreview
                ? `Invited to "${invitePreview.name}" (${invitePreview.member_count}/3 joined)`
                : `Pod invite code ready: ${pendingInviteCode}`}
            </p>
            <p className="text-[#9CA3AF] mt-0.5">
              {invitePreview?.is_full
                ? 'This pod is already full (max 3 members). You can still sign up and create your own.'
                : 'Sign up or sign in to land straight inside this pod.'}
            </p>
          </div>
        </div>
      )}

      {!isSupabaseConfigured && (
        <div className="mb-4 rounded-2xl border border-[rgba(255,107,53,0.35)] bg-[rgba(255,107,53,0.10)] p-3.5 text-xs text-[#F4F6F4] leading-relaxed">
          <strong className="text-[#FF6B35]">Setup needed for live accounts:</strong> add{' '}
          <code className="text-[#A3FF12]">VITE_SUPABASE_URL</code> and{' '}
          <code className="text-[#A3FF12]">VITE_SUPABASE_ANON_KEY</code> to <code className="text-[#A3FF12]">.env</code>.
          You can still explore immediately with <strong>Try demo</strong> below.
        </div>
      )}

      <div className="rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[#131814] p-4">
        <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[#0A0D0B] p-1 border border-[rgba(255,255,255,0.06)] mb-4">
          <button
            type="button"
            onClick={() => {
              setMode('signin')
              setError(null)
            }}
            className="min-h-[40px] rounded-xl text-xs font-bold transition-colors cursor-pointer"
            style={{
              backgroundColor: mode === 'signin' ? '#181F1A' : 'transparent',
              color: mode === 'signin' ? '#F4F6F4' : '#9CA3AF',
            }}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup')
              setError(null)
            }}
            className="min-h-[40px] rounded-xl text-xs font-bold transition-colors cursor-pointer"
            style={{
              backgroundColor: mode === 'signup' ? '#181F1A' : 'transparent',
              color: mode === 'signup' ? '#F4F6F4' : '#9CA3AF',
            }}
          >
            Create account
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          {mode === 'signup' && (
            <div>
              <label htmlFor="auth-name" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF] mb-1.5">
                First name
              </label>
              <input
                id="auth-name"
                type="text"
                autoComplete="given-name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your name"
                maxLength={40}
                className="w-full min-h-[46px] rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[#0A0D0B] px-3.5 text-sm text-[#F4F6F4] placeholder:text-[#6B7280] focus:border-[#A3FF12] focus:outline-none"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF] mb-1.5">
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full min-h-[46px] rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[#0A0D0B] px-3.5 text-sm text-[#F4F6F4] placeholder:text-[#6B7280] focus:border-[#A3FF12] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="auth-password" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF] mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full min-h-[46px] rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[#0A0D0B] px-3.5 pr-11 text-sm text-[#F4F6F4] placeholder:text-[#6B7280] focus:border-[#A3FF12] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-xl flex items-center justify-center text-[#9CA3AF] hover:text-[#F4F6F4] cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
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
            disabled={submitting}
            className="btn-lime w-full min-h-[50px] rounded-2xl flex items-center justify-center gap-2 text-sm cursor-pointer mt-2"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                {mode === 'signup' ? 'Create account' : 'Sign in'}
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </motion.button>
        </form>

        <p className="mt-3 text-[10px] text-[#9CA3AF] leading-relaxed text-center">
          Password reset by email is disabled on the free-tier setup (no custom SMTP). You can change your password anytime once signed in.
        </p>
      </div>

      <div className="mt-5 rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[#131814]/80 p-4">
        <div className="flex items-start gap-2.5 mb-3">
          <Sparkles className="h-4 w-4 text-[#A3FF12] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-[#F4F6F4]">Evaluating solo?</p>
            <p className="text-[11px] text-[#9CA3AF] mt-0.5">
              Open the offline sample-data experience with simulated friends (Priya & Aarav) and Demo Panel controls.
            </p>
          </div>
        </div>
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={onTryDemo}
          className="btn-surface w-full min-h-[46px] rounded-2xl text-xs flex items-center justify-center gap-2 cursor-pointer"
        >
          Try demo (sample data)
        </motion.button>
      </div>
    </div>
  )
}
