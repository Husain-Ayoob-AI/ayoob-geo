'use client'

import { useState, useCallback, useEffect } from 'react'
import dynamic from 'next/dynamic'
import GlassCard from '@/components/ui/GlassCard'
import TimeDial from '@/components/audio/TimeDial'
import InstrumentPanel from '@/components/audio/InstrumentPanel'
import VolumeControl from '@/components/audio/VolumeControl'
import TimeWarpEffect from '@/components/globe/TimeWarpEffect'
import { useCulturalAudio } from '@/hooks/useCulturalAudio'
import { useTimePeriod } from '@/hooks/useTimePeriod'
import { getRegionsByProximity } from '@/lib/culturalData'
import type { TimePeriodId } from '@/lib/culturalData'
import { TIME_PERIOD_ORDER } from '@/lib/culturalData'

// Dynamic import of the globe — must be ssr: false
const CulturalGlobe = dynamic(() => import('@/components/globe/CulturalGlobe'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-void flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-2 border-earth-contemporary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-white/60 font-mono text-sm tracking-widest">LOADING EARTH...</p>
      </div>
    </div>
  ),
})

interface WarpState {
  active: boolean
  fromPeriod: TimePeriodId
  toPeriod: TimePeriodId
  direction: 'forward' | 'backward'
}

export default function PlayPage() {
  const [hasStarted, setHasStarted] = useState(false)
  const [coords, setCoords] = useState({ lat: 20, lng: 0 })
  const [warpState, setWarpState] = useState<WarpState>({
    active: false,
    fromPeriod: 'contemporary',
    toPeriod: 'contemporary',
    direction: 'forward',
  })

  const {
    isPlaying,
    isReady,
    engineState,
    startAudio,
    stopAudio,
    setVolume,
    setTimePeriod: setEngineTimePeriod,
    updatePosition,
  } = useCulturalAudio()

  const { currentPeriodId, currentPeriodIndex, setPeriodById } = useTimePeriod(
    'contemporary',
    async (id) => {
      await setEngineTimePeriod(id)
    }
  )

  // Sync globe position to audio engine
  const handlePositionChange = useCallback(
    (lat: number, lng: number) => {
      setCoords({ lat, lng })
      updatePosition(lat, lng)
    },
    [updatePosition]
  )

  const handleTimeTravelTrigger = useCallback(
    (direction: 'forward' | 'backward') => {
      const delta = direction === 'forward' ? 1 : -1
      const newIndex = Math.max(
        0,
        Math.min(TIME_PERIOD_ORDER.length - 1, currentPeriodIndex + delta)
      )
      const newPeriod = TIME_PERIOD_ORDER[newIndex]

      if (newPeriod === currentPeriodId) return

      setWarpState({
        active: true,
        fromPeriod: currentPeriodId,
        toPeriod: newPeriod,
        direction,
      })

      setPeriodById(newPeriod)

      setTimeout(() => {
        setWarpState((prev) => ({ ...prev, active: false }))
      }, 1500)
    },
    [currentPeriodId, currentPeriodIndex, setPeriodById]
  )

  const handleStart = useCallback(async () => {
    setHasStarted(true)
    await startAudio()
  }, [startAudio])

  const handleTogglePlay = useCallback(async () => {
    if (isPlaying) {
      stopAudio()
    } else {
      await startAudio()
    }
  }, [isPlaying, startAudio, stopAudio])

  // Active region data for the panels
  const activeRegions = engineState?.activeRegions ?? getRegionsByProximity(coords.lat, coords.lng, 3).map((x) => ({ region: x.region, weight: x.weight }))
  const primaryRegion = activeRegions[0]?.region
  const activeRegionIds = activeRegions
    .filter((ar) => ar.weight > 0.1)
    .map((ar) => ar.region.id)

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === ' ' && hasStarted) {
        e.preventDefault()
        handleTogglePlay()
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
        const newIndex = Math.min(TIME_PERIOD_ORDER.length - 1, currentPeriodIndex + 1)
        setPeriodById(TIME_PERIOD_ORDER[newIndex])
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
        const newIndex = Math.max(0, currentPeriodIndex - 1)
        setPeriodById(TIME_PERIOD_ORDER[newIndex])
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [hasStarted, handleTogglePlay, currentPeriodIndex, setPeriodById])

  return (
    <div className="fixed inset-0 bg-void overflow-hidden">
      {/* Full-viewport globe */}
      <div className="absolute inset-0">
        <CulturalGlobe
          onPositionChange={handlePositionChange}
          onTimeTravelTrigger={handleTimeTravelTrigger}
          activeTimePeriod={currentPeriodId}
          activeRegionIds={activeRegionIds}
          className="w-full h-full"
        />
      </div>

      {/* Time warp effect overlay */}
      <TimeWarpEffect
        isWarping={warpState.active}
        fromPeriod={warpState.fromPeriod}
        toPeriod={warpState.toPeriod}
        direction={warpState.direction}
      />

      {/* Top-left: coordinates + region info */}
      <GlassCard
        className="absolute top-20 left-4 w-56 z-10"
        padding="sm"
        glow={primaryRegion?.color.replace(/[\d.]+\)$/, '1)')}
      >
        <div className="space-y-2">
          {/* Coordinates */}
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-earth-contemporary animate-pulse" />
            <span className="font-mono text-[10px] text-white/50 tracking-wider">
              {coords.lat.toFixed(2)}° {coords.lat >= 0 ? 'N' : 'S'},{' '}
              {Math.abs(coords.lng).toFixed(2)}° {coords.lng >= 0 ? 'E' : 'W'}
            </span>
          </div>

          {/* Primary region */}
          {primaryRegion && (
            <div>
              <p className="font-clash text-base font-bold text-white leading-tight">
                {primaryRegion.name}
              </p>
              <p className="font-mono text-[10px] text-white/40 mt-0.5">
                {primaryRegion.instruments.slice(0, 3).join(' · ')}
              </p>
            </div>
          )}

          {/* Blend regions */}
          {activeRegions.slice(1, 3).map(({ region, weight }) => (
            weight > 0.1 && (
              <div key={region.id} className="flex items-center gap-2" style={{ opacity: weight }}>
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: region.color.replace(/[\d.]+\)$/, '0.8)') }}
                />
                <span className="font-mono text-[10px] text-white/50 truncate">{region.name}</span>
                <span className="font-mono text-[9px] text-white/30 ml-auto">
                  {Math.round(weight * 100)}%
                </span>
              </div>
            )
          ))}
        </div>
      </GlassCard>

      {/* Right: Time dial */}
      <GlassCard
        className="absolute top-20 right-4 w-52 z-10"
        padding="sm"
      >
        <TimeDial
          currentPeriodId={currentPeriodId}
          onChange={setPeriodById}
        />
      </GlassCard>

      {/* Bottom-left: Instrument panel */}
      <GlassCard
        className="absolute bottom-20 left-4 w-56 z-10"
        padding="sm"
      >
        <InstrumentPanel
          activeRegions={activeRegions}
          currentTimePeriod={currentPeriodId}
        />
      </GlassCard>

      {/* Bottom: Volume & transport controls */}
      <GlassCard
        className="absolute bottom-4 left-1/2 -translate-x-1/2 w-72 z-10"
        padding="sm"
      >
        <VolumeControl
          volume={engineState?.volume ?? 0.75}
          isPlaying={isPlaying}
          onVolumeChange={setVolume}
          onTogglePlay={handleTogglePlay}
        />
      </GlassCard>

      {/* Keyboard shortcuts hint */}
      <div className="absolute bottom-4 right-4 z-10 text-right space-y-1">
        <p className="font-mono text-[9px] text-white/20">SPACE: play/pause</p>
        <p className="font-mono text-[9px] text-white/20">↑↓: change era</p>
        <p className="font-mono text-[9px] text-white/20">FLICK: time-travel</p>
      </div>

      {/* Click-to-begin overlay */}
      {!hasStarted && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-void/80 backdrop-blur-sm">
          <div className="text-center max-w-md px-6">
            <div className="w-20 h-20 rounded-full border-2 border-earth-contemporary flex items-center justify-center mx-auto mb-8 hover:bg-earth-contemporary/10 transition-colors cursor-pointer group"
              onClick={handleStart}
            >
              <span className="border-t-8 border-b-8 border-l-12 border-transparent border-l-earth-contemporary group-hover:border-l-white transition-colors"
                style={{ borderLeftWidth: '16px', borderTopWidth: '10px', borderBottomWidth: '10px', marginLeft: '4px' }}
              />
            </div>

            <h2 className="font-clash text-3xl font-bold text-white mb-3">
              Click to Begin
            </h2>
            <p className="text-white/50 text-sm mb-8 leading-relaxed">
              Audio requires a user interaction to start. Click anywhere to activate
              the Web Audio engine and begin your journey.
            </p>
            <button
              onClick={handleStart}
              className="px-8 py-4 rounded-xl font-mono text-sm tracking-[0.2em] uppercase text-black bg-earth-contemporary hover:bg-white transition-all duration-300 font-bold shadow-[0_0_30px_rgba(0,240,255,0.4)]"
            >
              Activate Audio
            </button>

            <p className="mt-6 font-mono text-[10px] text-white/30 tracking-wider">
              Spin the globe · Drag the time dial · Hear the world
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
