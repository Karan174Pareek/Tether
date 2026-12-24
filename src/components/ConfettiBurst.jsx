import { useEffect, useRef } from 'react'

const COLORS = ['#A3FF12', '#FF6B35', '#F4F6F4', '#C7FF66', '#FF996E']

export function ConfettiBurst({ trigger }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!trigger) return undefined
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined

    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const width = (canvas.width = canvas.offsetWidth || 390)
    const height = (canvas.height = canvas.offsetHeight || 720)

    const particles = Array.from({ length: 78 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 78 + (Math.random() - 0.5) * 0.4
      const speed = 3.6 + Math.random() * 6.8
      return {
        x: width / 2,
        y: height * 0.34,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        size: 5 + Math.random() * 6,
        color: COLORS[idx % COLORS.length],
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.28,
        alpha: 1,
      }
    })

    let rafId = 0
    let frame = 0

    const tick = () => {
      frame += 1
      ctx.clearRect(0, 0, width, height)
      let alive = 0

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.19
        p.vx *= 0.99
        p.rotation += p.vr
        if (frame > 48) p.alpha -= 0.028

        if (p.alpha > 0 && p.y < height + 20) {
          alive += 1
          ctx.save()
          ctx.globalAlpha = Math.max(0, p.alpha)
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rotation)
          ctx.fillStyle = p.color
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.58)
          ctx.restore()
        }
      }

      if (alive > 0 && frame < 110) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        ctx.clearRect(0, 0, width, height)
      }
    }

    rafId = window.requestAnimationFrame(tick)
    return () => {
      window.cancelAnimationFrame(rafId)
      ctx.clearRect(0, 0, width, height)
    }
  }, [trigger])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed md:absolute inset-0 z-40 h-full w-full"
    />
  )
}
