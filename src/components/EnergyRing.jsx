import { motion } from 'motion/react'

const SIZE = 216
const STROKE = 18
const CENTER = SIZE / 2
const RADIUS = CENTER - STROKE - 4
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const GAP = 14
const SEGMENT_LENGTH = (CIRCUMFERENCE - GAP * 3) / 3

function getSegmentColor(member, idx) {
  if (member.status === 'mercy' || member.status === 'rescued') return '#FF6B35'
  if (member.effortPct >= 100) {
    return idx === 1 ? '#A3FF12' : idx === 0 ? '#A3FF12' : '#A3FF12'
  }
  return 'rgba(255,255,255,0.12)'
}

export function EnergyRing({ percent, members, karanStatus }) {
  const isComplete = percent >= 100
  const isCoralFinish = karanStatus === 'mercy' || karanStatus === 'rescued'
  const statusLabel =
    karanStatus === 'done'
      ? 'Locked at 100%'
      : karanStatus === 'mercy'
        ? 'Mercy Save · 100%'
        : karanStatus === 'rescued'
          ? 'Clutch Saved · 100%'
          : '2 of 3 checked in'

  return (
    <div className="relative flex flex-col items-center justify-center py-2">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-44 w-44 rounded-full blur-3xl transition-opacity duration-500"
        style={{
          backgroundColor: isCoralFinish ? 'rgba(255,107,53,0.18)' : 'rgba(163,255,18,0.18)',
          opacity: isComplete ? 0.95 : 0.45,
        }}
      />

      <div className="relative" style={{ width: SIZE, height: SIZE }}>
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="-rotate-90"
          role="img"
          aria-label={`Shared pod energy ring at ${percent} percent`}
        >
          {members.map((member, idx) => {
            const offset = -(idx * (SEGMENT_LENGTH + GAP))
            const filledLen = (SEGMENT_LENGTH * Math.max(0, Math.min(100, member.effortPct))) / 100
            const color = getSegmentColor(member, idx)

            return (
              <g key={member.id}>
                <circle
                  cx={CENTER}
                  cy={CENTER}
                  r={RADIUS}
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth={STROKE}
                  strokeLinecap="round"
                  strokeDasharray={`${SEGMENT_LENGTH} ${CIRCUMFERENCE - SEGMENT_LENGTH}`}
                  strokeDashoffset={offset}
                />
                {member.effortPct > 0 && (
                  <motion.circle
                    cx={CENTER}
                    cy={CENTER}
                    r={RADIUS}
                    fill="none"
                    stroke={color}
                    strokeWidth={STROKE}
                    strokeLinecap="round"
                    initial={{ strokeDasharray: `0 ${CIRCUMFERENCE}` }}
                    animate={{ strokeDasharray: `${filledLen} ${CIRCUMFERENCE - filledLen}` }}
                    transition={{ type: 'spring', stiffness: 120, damping: 20, mass: 0.9 }}
                    strokeDashoffset={offset}
                  />
                )}
              </g>
            )
          })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9CA3AF]">
            Shared effort
          </span>
          <motion.span
            key={percent}
            initial={{ scale: 0.88, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            className="text-5xl font-extrabold tracking-tight text-[#F4F6F4] leading-none mt-1 tabular-nums"
          >
            {percent}%
          </motion.span>
          <span
            className="mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
            style={{
              backgroundColor: isCoralFinish
                ? 'rgba(255,107,53,0.16)'
                : isComplete
                  ? 'rgba(163,255,18,0.16)'
                  : 'rgba(255,255,255,0.06)',
              color: isCoralFinish ? '#FF6B35' : isComplete ? '#A3FF12' : '#9CA3AF',
            }}
          >
            {statusLabel}
          </span>
        </div>
      </div>

      <div className="mt-2 flex items-center gap-4 text-[11px] text-[#9CA3AF]">
        {members.map((m) => (
          <div key={m.id} className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor:
                  m.status === 'mercy' || m.status === 'rescued'
                    ? '#FF6B35'
                    : m.effortPct >= 100
                      ? '#A3FF12'
                      : 'rgba(255,255,255,0.22)',
              }}
            />
            <span className="font-medium text-[#F4F6F4]">{m.name}</span>
            <span className="tabular-nums">{m.effortPct}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
