import { useEffect, useRef } from 'react'
import pointer, { subscribeToPointer } from '../../lib/pointer'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
}

const COUNT = 60
/** Particles closer than this to each other get a connecting line. */
const LINK_DISTANCE = 130
/** Particles inside this radius drift away from the cursor. */
const CURSOR_RADIUS = 180

/** The drifting emerald constellation pinned behind the whole page. */
export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const unsubscribe = subscribeToPointer()
    let width = 0
    let height = 0
    let particles: Particle[] = []
    let frame = 0

    const seed = () => {
      particles = Array.from({ length: COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.5 + 0.5,
      }))
    }

    const resize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      if (particles.length === 0) seed()
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1

        // Subtle repulsion so the field reacts to the cursor.
        const dx = pointer.x - p.x
        const dy = pointer.y - p.y
        if (Math.hypot(dx, dy) < CURSOR_RADIUS) {
          p.x -= dx * 0.0025
          p.y -= dy * 0.0025
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(52,211,153,0.55)'
        ctx.fill()
      }

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i]
          const b = particles[j]
          const distance = Math.hypot(a.x - b.x, a.y - b.y)
          if (distance >= LINK_DISTANCE) continue

          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(52,211,153,${0.12 * (1 - distance / LINK_DISTANCE)})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }

      frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      unsubscribe()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-55"
    />
  )
}
