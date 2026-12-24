import { ShieldCheck, Sparkles, Users } from 'lucide-react'
import { POD_META } from '../data/podSeed'

export function PhoneShell({
  children,
  day,
  onOpenDemo,
  showHeaderControls = true,
  isDemoMode = false,
}) {
  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row md:items-center md:justify-center md:gap-14 lg:gap-20 md:px-10 md:py-8 desktop-grid-dots">
      <aside className="hidden md:flex md:flex-col md:max-w-sm lg:max-w-md md:shrink-0">
        <div className="inline-flex items-center gap-2 self-start rounded-full border border-[rgba(255,255,255,0.08)] bg-[#131814] px-3.5 py-1.5 text-xs font-semibold text-[#A3FF12] tracking-wide mb-6">
          <span className="h-2 w-2 rounded-full bg-[#A3FF12]" />
          {isDemoMode ? 'TETHER · DEMO MODE (SAMPLE DATA)' : 'TETHER · CO-OP GYM APP'}
        </div>
        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F4F6F4] leading-[1.08]">
          {POD_META.tagline}
        </h1>
        <p className="mt-4 text-base text-[#9CA3AF] leading-relaxed">
          Built for gym beginners who feel nervous on the floor. Guided 3–4 exercise sessions with clear steps, common
          mistake checks, rest timers, and an easier option—shared in a private pod of 3 friends where nobody compares
          weights or calories.
        </p>

        <div className="mt-8 space-y-3">
          <div className="flex items-start gap-3 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[#131814]/85 p-3.5">
            <Users className="h-4 w-4 text-[#A3FF12] mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[#F4F6F4]">
                {isDemoMode ? `Demo Pod: ${POD_META.name}` : 'Private 3-person pods'}
              </p>
              <p className="text-xs text-[#9CA3AF] mt-0.5">
                {isDemoMode
                  ? 'Karan (you), plus simulated gym buddies Priya & Aarav.'
                  : 'Invite up to 2 real friends with a shareable link. Live Realtime updates, zero weight comparisons.'}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[#131814]/85 p-3.5">
            <ShieldCheck className="h-4 w-4 text-[#FF6B35] mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[#F4F6F4]">
                {isDemoMode ? 'Sample Data Only' : 'Secured & Honest'}
              </p>
              <p className="text-xs text-[#9CA3AF] mt-0.5">
                {isDemoMode
                  ? 'Rule-based plans (not AI-generated). Demo progress lives locally in your browser.'
                  : 'Rule-based plans (not AI-generated). Row Level Security protects every pod and private snap.'}
              </p>
            </div>
          </div>
        </div>

        {showHeaderControls && (
          <button
            type="button"
            onClick={onOpenDemo}
            className="mt-6 self-start inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.12)] bg-[#131814] px-4 py-2 text-xs font-semibold text-[#F4F6F4] hover:bg-[#181F1A] transition-colors cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#A3FF12]" />
            Open Demo Panel · Day {day}
          </button>
        )}
      </aside>

      <div className="relative w-full md:w-[400px] md:max-w-[400px] min-h-screen md:min-h-[820px] md:h-[820px] md:rounded-[44px] md:border md:border-[rgba(255,255,255,0.12)] bg-[#0A0D0B] md:shadow-[0_32px_80px_rgba(0,0,0,0.72),0_0_0_8px_#131814] overflow-hidden flex flex-col">
        <div
          aria-hidden="true"
          className="hidden md:flex items-center justify-center pt-3 pb-1.5 bg-[#0A0D0B] shrink-0"
        >
          <div className="h-1.5 w-20 rounded-full bg-[rgba(255,255,255,0.12)]" />
        </div>
        {children}
      </div>
    </div>
  )
}
