'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const posRef = useRef({ x: 0, y: 0 })
  const trailPosRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    // Only on non-touch devices
    if ('ontouchstart' in window) return
    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cursor = cursorRef.current
    const trail = trailRef.current
    if (!cursor || !trail) return

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY }
      cursor.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`
    }

    const animate = () => {
      trailPosRef.current.x += (posRef.current.x - trailPosRef.current.x) * 0.12
      trailPosRef.current.y += (posRef.current.y - trailPosRef.current.y) * 0.12
      trail.style.transform = `translate(${trailPosRef.current.x - 16}px, ${trailPosRef.current.y - 16}px)`
      requestAnimationFrame(animate)
    }

    const onMouseDown = () => cursor.classList.add('scale-50')
    const onMouseUp = () => cursor.classList.remove('scale-50')

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('mouseup', onMouseUp)
    const rafId = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('mouseup', onMouseUp)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      {/* Inner dot */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 z-[9999] w-2 h-2 rounded-full bg-earth-contemporary pointer-events-none transition-transform duration-75"
        style={{ willChange: 'transform' }}
      />
      {/* Outer ring (lagging) */}
      <div
        ref={trailRef}
        className="fixed top-0 left-0 z-[9998] w-8 h-8 rounded-full border border-earth-contemporary/40 pointer-events-none"
        style={{ willChange: 'transform' }}
      />
    </>
  )
}
