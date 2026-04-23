'use client'

import { useEffect, useRef } from 'react'
import type { TimePeriodId } from '@/lib/culturalData'
import { TIME_PERIODS } from '@/lib/culturalData'

interface TimeWarpEffectProps {
  isWarping: boolean
  fromPeriod: TimePeriodId
  toPeriod: TimePeriodId
  direction: 'forward' | 'backward'
}

export default function TimeWarpEffect({
  isWarping,
  fromPeriod,
  toPeriod,
  direction,
}: TimeWarpEffectProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animFrameRef = useRef<number | null>(null)

  const toPeriodData = TIME_PERIODS.find((p) => p.id === toPeriod)

  useEffect(() => {
    if (!isWarping || !overlayRef.current || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const color = toPeriodData?.color ?? '#00F0FF'
    let progress = 0
    const particles: Array<{ x: number; y: number; vx: number; vy: number; size: number; alpha: number }> = []

    // Create star-streak particles for time-warp visual
    for (let i = 0; i < 120; i++) {
      const angle = direction === 'forward' ? Math.random() * Math.PI * 2 : Math.random() * Math.PI * 2
      const speed = 3 + Math.random() * 8
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 400,
        y: canvas.height / 2 + (Math.random() - 0.5) * 400,
        vx: Math.cos(angle) * speed * (direction === 'forward' ? 1 : -1),
        vy: Math.sin(angle) * speed,
        size: Math.random() * 3 + 1,
        alpha: Math.random(),
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      progress += 0.025

      // Radial gradient flash
      const flashAlpha = Math.sin(progress * Math.PI) * 0.6
      const grad = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width * 0.6
      )
      grad.addColorStop(0, `${color}${Math.floor(flashAlpha * 255).toString(16).padStart(2, '0')}`)
      grad.addColorStop(1, 'transparent')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Star streaks
      for (const p of particles) {
        p.x += p.vx * (1 + progress * 3)
        p.y += p.vy * (1 + progress * 3)
        p.alpha = Math.sin(progress * Math.PI) * (0.5 + Math.random() * 0.5)

        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(p.x - p.vx * 6, p.y - p.vy * 6)
        ctx.strokeStyle = `${color}${Math.floor(p.alpha * 255).toString(16).padStart(2, '0')}`
        ctx.lineWidth = p.size
        ctx.stroke()
      }

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(animate)
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
      }
    }

    animFrameRef.current = requestAnimationFrame(animate)

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [isWarping, direction, toPeriodData?.color])

  if (!isWarping) return null

  return (
    <div
      ref={overlayRef}
      id="time-warp-overlay"
      className="fixed inset-0 z-50 pointer-events-none"
    >
      <canvas ref={canvasRef} className="w-full h-full" />

      {/* Era label */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="text-center animate-time-warp"
          style={{ animationDuration: '1.5s' }}
        >
          <p className="text-white/60 font-mono text-xs tracking-[0.3em] uppercase mb-2">
            {direction === 'forward' ? 'traveling forward' : 'traveling backward'}
          </p>
          <p
            className="font-clash text-5xl md:text-7xl font-bold tracking-tight"
            style={{ color: toPeriodData?.color ?? '#00F0FF' }}
          >
            {toPeriodData?.name}
          </p>
          <p className="text-white/60 font-mono text-sm mt-2">
            {toPeriodData?.yearRange}
          </p>
        </div>
      </div>
    </div>
  )
}
