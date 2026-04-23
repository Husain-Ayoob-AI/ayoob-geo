'use client'

import { useRef, useCallback, useState } from 'react'
import { TIME_PERIODS, TIME_PERIOD_ORDER, type TimePeriodId } from '@/lib/culturalData'

interface TimeDialProps {
  currentPeriodId: TimePeriodId
  onChange: (id: TimePeriodId) => void
  className?: string
}

export default function TimeDial({ currentPeriodId, onChange, className = '' }: TimeDialProps) {
  const currentIndex = TIME_PERIOD_ORDER.indexOf(currentPeriodId)
  const currentPeriod = TIME_PERIODS.find((p) => p.id === currentPeriodId)!
  const [isDragging, setIsDragging] = useState(false)
  const dragStartY = useRef(0)
  const dragStartIndex = useRef(0)

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      setIsDragging(true)
      dragStartY.current = e.clientY
      dragStartIndex.current = currentIndex
      e.preventDefault()
    },
    [currentIndex]
  )

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging) return
      const dy = dragStartY.current - e.clientY
      const indexDelta = Math.round(dy / 40)
      const newIndex = Math.max(
        0,
        Math.min(TIME_PERIOD_ORDER.length - 1, dragStartIndex.current + indexDelta)
      )
      if (newIndex !== currentIndex) {
        onChange(TIME_PERIOD_ORDER[newIndex])
      }
    },
    [isDragging, currentIndex, onChange]
  )

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault()
      const delta = e.deltaY > 0 ? 1 : -1
      const newIndex = Math.max(0, Math.min(TIME_PERIOD_ORDER.length - 1, currentIndex + delta))
      onChange(TIME_PERIOD_ORDER[newIndex])
    },
    [currentIndex, onChange]
  )

  return (
    <div
      className={`select-none ${className}`}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Dial label */}
      <div className="text-center mb-3">
        <p className="font-mono text-[10px] tracking-[0.25em] text-white/40 uppercase">Time Period</p>
      </div>

      {/* Vertical dial segments */}
      <div
        className={`relative cursor-ns-resize ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onMouseDown={handleMouseDown}
        onWheel={handleWheel}
      >
        <div className="flex flex-col gap-1">
          {TIME_PERIODS.map((period, i) => {
            const isActive = period.id === currentPeriodId
            const distance = Math.abs(i - currentIndex)
            const opacity = Math.max(0.15, 1 - distance * 0.18)

            return (
              <button
                key={period.id}
                onClick={() => onChange(period.id)}
                className="relative flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 text-left group"
                style={{
                  opacity,
                  transform: `scale(${isActive ? 1 : 0.95 - distance * 0.02})`,
                  background: isActive
                    ? `${period.color}22`
                    : 'transparent',
                  border: isActive
                    ? `1px solid ${period.color}66`
                    : '1px solid transparent',
                }}
              >
                {/* Color dot */}
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0 transition-all duration-300"
                  style={{
                    background: period.color,
                    boxShadow: isActive ? `0 0 8px ${period.color}` : 'none',
                  }}
                />

                {/* Period name */}
                <span
                  className="font-mono text-xs tracking-wider truncate"
                  style={{ color: isActive ? period.color : 'rgba(255,255,255,0.5)' }}
                >
                  {period.name}
                </span>

                {/* Active glow indicator */}
                {isActive && (
                  <span
                    className="ml-auto font-mono text-[9px] tracking-wider opacity-60"
                    style={{ color: period.color }}
                  >
                    ◄
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Drag handle indicator */}
        <div className="absolute -right-3 top-1/2 -translate-y-1/2 flex flex-col gap-1 opacity-30">
          <div className="w-1 h-1 rounded-full bg-white" />
          <div className="w-1 h-1 rounded-full bg-white" />
          <div className="w-1 h-1 rounded-full bg-white" />
        </div>
      </div>

      {/* Current era info */}
      <div
        className="mt-4 p-3 rounded-lg border"
        style={{
          background: `${currentPeriod.color}11`,
          borderColor: `${currentPeriod.color}33`,
        }}
      >
        <p className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase mb-1">
          {currentPeriod.yearRange}
        </p>
        <p className="text-white/70 text-xs leading-relaxed">
          {currentPeriod.description}
        </p>
      </div>

      {/* Spin hint */}
      <div className="mt-3 text-center">
        <p className="font-mono text-[9px] text-white/25 tracking-wider">
          FLICK GLOBE TO TIME-TRAVEL
        </p>
      </div>
    </div>
  )
}
