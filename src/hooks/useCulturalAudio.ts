'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import type { EngineState } from '@/components/audio/CulturalSonicEngine'
import type { TimePeriodId } from '@/lib/culturalData'

export interface UseCulturalAudioReturn {
  isReady: boolean
  isPlaying: boolean
  engineState: EngineState | null
  startAudio: () => Promise<void>
  stopAudio: () => void
  setVolume: (vol: number) => void
  setTimePeriod: (id: TimePeriodId) => Promise<void>
  updatePosition: (lat: number, lng: number) => Promise<void>
}

export function useCulturalAudio(): UseCulturalAudioReturn {
  const [isReady, setIsReady] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [engineState, setEngineState] = useState<EngineState | null>(null)
  const engineRef = useRef<import('@/components/audio/CulturalSonicEngine').CulturalSonicEngine | null>(null)

  const handleStateChange = useCallback((state: EngineState) => {
    setEngineState(state)
    setIsPlaying(state.isPlaying)
    setIsReady(state.isReady)
  }, [])

  useEffect(() => {
    let mounted = true

    async function initEngine() {
      const { getEngine } = await import('@/components/audio/CulturalSonicEngine')
      if (!mounted) return

      const engine = getEngine(handleStateChange)
      engineRef.current = engine
      await engine.init()
    }

    initEngine().catch(console.error)

    return () => {
      mounted = false
      // Don't destroy singleton on component unmount — only on page unload
    }
  }, [handleStateChange])

  const startAudio = useCallback(async () => {
    if (!engineRef.current) return
    await engineRef.current.start()
  }, [])

  const stopAudio = useCallback(() => {
    engineRef.current?.stop()
  }, [])

  const setVolume = useCallback((vol: number) => {
    engineRef.current?.setVolume(vol)
  }, [])

  const setTimePeriod = useCallback(async (id: TimePeriodId) => {
    await engineRef.current?.setTimePeriod(id)
  }, [])

  const updatePosition = useCallback(async (lat: number, lng: number) => {
    await engineRef.current?.updatePosition(lat, lng)
  }, [])

  return {
    isReady,
    isPlaying,
    engineState,
    startAudio,
    stopAudio,
    setVolume,
    setTimePeriod,
    updatePosition,
  }
}
