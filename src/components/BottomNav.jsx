import { motion } from 'motion/react'
import { HeartHandshake, Sparkles, TrendingUp, Users } from 'lucide-react'

const TABS = [
  { id: 'pod', label: 'Pod', Icon: Users },
  { id: 'progress', label: 'Progress', Icon: TrendingUp },
  { id: 'mercy', label: 'Mercy', Icon: HeartHandshake },
  { id: 'recap', label: 'Recap', Icon: Sparkles },
]

export function BottomNav({ activeTab, onChange, mercyAlert, recapUnlocked }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="shrink-0 border-t border-[rgba(255,255,255,0.08)] bg-[#0A0D0B]/95 backdrop-blur-md px-3 pt-2 pb-3"
    >
      <div className="grid grid-cols-4 gap-1.5">
        {TABS.map(({ id, label, Icon }) => {
          const active = activeTab === id
          const showDot = (id === 'mercy' && mercyAlert) || (id === 'recap' && recapUnlocked)

          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              aria-current={active ? 'page' : undefined}
              className="relative flex flex-col items-center justify-center gap-1 min-h-[48px] rounded-2xl transition-colors cursor-pointer"
            >
              {active && (
                <motion.div
                  layoutId="tether-bottom-nav-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-2xl bg-[#181F1A] border border-[rgba(255,255,255,0.10)]"
                />
              )}
              <span className="relative z-10 flex items-center justify-center">
                <Icon
                  className="h-5 w-5 transition-colors"
                  style={{
                    color: active ? (id === 'mercy' ? '#FF6B35' : '#A3FF12') : '#9CA3AF',
                  }}
                />
                {showDot && (
                  <span
                    className="absolute -top-0.5 -right-1 h-2 w-2 rounded-full ring-2 ring-[#0A0D0B]"
                    style={{ backgroundColor: id === 'mercy' ? '#FF6B35' : '#A3FF12' }}
                  />
                )}
              </span>
              <span
                className="relative z-10 text-[10px] font-semibold transition-colors"
                style={{ color: active ? '#F4F6F4' : '#9CA3AF' }}
              >
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
