'use client'

import { useMemo } from 'react'
import type { CulturalRegion, TimePeriodId } from '@/lib/culturalData'
import { TIME_PERIODS } from '@/lib/culturalData'

interface ActiveRegionEntry {
  region: CulturalRegion
  weight: number
}

interface InstrumentPanelProps {
  activeRegions: ActiveRegionEntry[]
  currentTimePeriod: TimePeriodId
  className?: string
}

const ROLE_ICONS: Record<string, string> = {
  melody: '♩',
  harmony: '♫',
  rhythm: '◉',
  drone: '∿',
}

const ROLE_COLORS: Record<string, string> = {
  melody: '#00F0FF',
  harmony: '#FFB800',
  rhythm: '#FF6B35',
  drone: '#A78BFA',
}

export default function InstrumentPanel({
  activeRegions,
  currentTimePeriod,
  className = '',
}: InstrumentPanelProps) {
  const period = TIME_PERIODS.find((p) => p.id === currentTimePeriod)!

  const instruments = useMemo(() => {
    const result: Array<{
      name: string
      role: string
      regionName: string
      regionColor: string
      weight: number
    }> = []

    for (const { region, weight } of activeRegions) {
      if (weight < 0.05) continue
      const periodData = region.timePeriodData[currentTimePeriod]
      for (const instr of periodData.instruments.slice(0, period.layerCount)) {
        result.push({
          name: instr.name,
          role: instr.role,
          regionName: region.name,
          regionColor: region.color.replace(/[\d.]+\)$/, '0.8)'),
          weight,
        })
      }
    }

    return result.slice(0, 8) // Max 8 visible instruments
  }, [activeRegions, currentTimePeriod, period.layerCount])

  if (instruments.length === 0) {
    return (
      <div className={`${className}`}>
        <p className="font-mono text-[10px] text-white/30 tracking-widest uppercase">
          Navigate the globe to hear music
        </p>
      </div>
    )
  }

  return (
    <div className={`space-y-2 ${className}`}>
      <p className="font-mono text-[10px] tracking-[0.25em] text-white/40 uppercase mb-3">
        Active Instruments
      </p>

      {instruments.map((instr, i) => (
        <div
          key={`${instr.name}-${i}`}
          className="flex items-center gap-2 group"
          style={{
            opacity: 0.3 + instr.weight * 0.7,
          }}
        >
          {/* Role icon */}
          <span
            className="w-5 h-5 flex items-center justify-center text-xs flex-shrink-0"
            style={{ color: ROLE_COLORS[instr.role] ?? '#fff' }}
          >
            {ROLE_ICONS[instr.role] ?? '♪'}
          </span>

          {/* Instrument info */}
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-medium truncate leading-none">{instr.name}</p>
            <p className="text-white/40 text-[10px] font-mono truncate">{instr.regionName}</p>
          </div>

          {/* Weight bar */}
          <div className="w-10 h-1 rounded-full bg-white/10 overflow-hidden flex-shrink-0">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${instr.weight * 100}%`,
                background: instr.regionColor,
              }}
            />
          </div>
        </div>
      ))}

      {/* Era label */}
      <div
        className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2"
      >
        <span
          className="w-2 h-2 rounded-full flex-shrink-0"
          style={{ background: period.color, boxShadow: `0 0 6px ${period.color}` }}
        />
        <span className="font-mono text-[10px] tracking-wider" style={{ color: period.color }}>
          {period.name.toUpperCase()} ERA
        </span>
      </div>
    </div>
  )
}
