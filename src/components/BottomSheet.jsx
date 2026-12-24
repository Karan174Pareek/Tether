import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'

export function BottomSheet({ open, onClose, title, subtitle, children, accent = 'lime' }) {
  useEffect(() => {
    if (!open) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed md:absolute inset-0 z-50 flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.button
            type="button"
            aria-label="Close panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/72 backdrop-blur-[2px] cursor-pointer"
          />

          <motion.div
            initial={{ y: '100%', opacity: 0.8 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.8 }}
            transition={{ type: 'spring', stiffness: 360, damping: 34, mass: 0.85 }}
            className="relative z-10 w-full max-w-[430px] max-h-[90vh] md:max-h-[750px] flex flex-col rounded-t-[28px] border-t border-x border-[rgba(255,255,255,0.12)] bg-[#131814] shadow-[0_-18px_48px_rgba(0,0,0,0.65)]"
          >
            <div className="flex justify-center pt-2.5 pb-1 shrink-0">
              <div className="h-1 w-10 rounded-full bg-[rgba(255,255,255,0.18)]" />
            </div>

            <div className="flex items-start justify-between gap-3 px-5 pt-2 pb-3 border-b border-[rgba(255,255,255,0.08)] shrink-0">
              <div className="min-w-0">
                <h2 className="text-lg font-bold tracking-tight text-[#F4F6F4] flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: accent === 'coral' ? '#FF6B35' : '#A3FF12' }}
                  />
                  {title}
                </h2>
                {subtitle && <p className="text-xs text-[#9CA3AF] mt-0.5">{subtitle}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="h-9 w-9 rounded-full flex items-center justify-center border border-[rgba(255,255,255,0.08)] bg-[#181F1A] text-[#9CA3AF] hover:text-[#F4F6F4] transition-colors shrink-0 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto phone-scroll px-5 py-4 pb-7">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
