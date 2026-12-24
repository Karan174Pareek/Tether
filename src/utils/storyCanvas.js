function drawRoundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2)
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + width, y, x + width, y + height, r)
  ctx.arcTo(x + width, y + height, x, y + height, r)
  ctx.arcTo(x, y + height, x, y, r)
  ctx.arcTo(x, y, x + width, y, r)
  ctx.closePath()
}

export function renderStoryCardBlob({ podName, stats, challengeTitle }) {
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1920
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#0A0D0B'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const limeGlow = ctx.createRadialGradient(200, 320, 40, 200, 320, 560)
  limeGlow.addColorStop(0, 'rgba(163, 255, 18, 0.20)')
  limeGlow.addColorStop(1, 'rgba(163, 255, 18, 0)')
  ctx.fillStyle = limeGlow
  ctx.fillRect(0, 0, 1080, 1920)

  const coralGlow = ctx.createRadialGradient(880, 1520, 40, 880, 1520, 560)
  coralGlow.addColorStop(0, 'rgba(255, 107, 53, 0.20)')
  coralGlow.addColorStop(1, 'rgba(255, 107, 53, 0)')
  ctx.fillStyle = coralGlow
  ctx.fillRect(0, 0, 1080, 1920)

  ctx.fillStyle = '#A3FF12'
  ctx.font = '800 44px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText('TETHER', 96, 152)

  ctx.fillStyle = '#9CA3AF'
  ctx.font = '600 32px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText('WEEK 1 GYM RECAP', 96, 206)

  ctx.fillStyle = '#F4F6F4'
  ctx.font = '800 84px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText(podName, 96, 336)

  ctx.fillStyle = '#9CA3AF'
  ctx.font = '500 38px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText('Never walk into the gym alone.', 96, 402)

  const cx = 540
  const cy = 760
  const radius = 210
  ctx.lineWidth = 42
  ctx.strokeStyle = 'rgba(255,255,255,0.09)'
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2)
  ctx.stroke()

  ctx.strokeStyle = '#A3FF12'
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (stats.daysHit / 7))
  ctx.stroke()

  ctx.fillStyle = '#F4F6F4'
  ctx.textAlign = 'center'
  ctx.font = '800 108px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText(`${stats.daysHit}/7`, cx, cy + 16)

  ctx.fillStyle = '#9CA3AF'
  ctx.font = '600 34px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText('DAYS HIT TOGETHER', cx, cy + 78)
  ctx.textAlign = 'left'

  const cardY = 1070
  drawRoundedRect(ctx, 96, cardY, 420, 220, 36)
  ctx.fillStyle = '#131814'
  ctx.fill()
  ctx.lineWidth = 2
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'
  ctx.stroke()

  ctx.fillStyle = '#9CA3AF'
  ctx.font = '600 28px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText('CLUTCH SAVES', 136, cardY + 74)
  ctx.fillStyle = '#FF6B35'
  ctx.font = '800 76px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText(`${stats.clutchSaves}`, 136, cardY + 164)

  drawRoundedRect(ctx, 564, cardY, 420, 220, 36)
  ctx.fillStyle = '#131814'
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = '#9CA3AF'
  ctx.font = '600 28px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText('TOP SAVER', 604, cardY + 74)
  ctx.fillStyle = '#A3FF12'
  ctx.font = '800 60px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText(stats.topSaver, 604, cardY + 162)

  const progY = 1332
  drawRoundedRect(ctx, 96, progY, 888, 196, 36)
  ctx.fillStyle = '#131814'
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = '#9CA3AF'
  ctx.font = '600 28px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText('PERSONAL PROGRESS (NO WEIGHTS COMPARED)', 136, progY + 72)
  ctx.fillStyle = '#F4F6F4'
  ctx.font = '800 64px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText(`${stats.startSets} sets  →  ${stats.endSets} sets`, 136, progY + 150)

  const nextY = 1572
  drawRoundedRect(ctx, 96, nextY, 888, 174, 36)
  ctx.fillStyle = 'rgba(163,255,18,0.12)'
  ctx.fill()
  ctx.strokeStyle = 'rgba(163,255,18,0.35)'
  ctx.stroke()

  ctx.fillStyle = '#A3FF12'
  ctx.font = '700 26px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText('WEEK 2 CO-OP GYM CHALLENGE', 136, nextY + 66)
  ctx.fillStyle = '#F4F6F4'
  ctx.font = '700 40px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText(challengeTitle, 136, nextY + 128)

  ctx.fillStyle = '#9CA3AF'
  ctx.font = '500 28px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText('Sample demo data · 3AM Iron Club', 96, 1838)

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png')
  })
}
