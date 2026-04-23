'use client'

import { useState, useRef, useCallback } from 'react'
import { TIME_PERIOD_ORDER, type TimePeriodId } from '@/lib/culturalData'

export interface GlobeInteractionState {
  lat: number
  lng: number
  isSpinning: boolean
  spinVelocityX: number
}

export interface UseGlobeInteractionReturn {
  lat: number
  lng: number
  isSpinning: boolean
  onGlobeClick: (coords: { lat: number; lng: number }) => void
  onGlobeMouseMove: (coords: { lat: number; lng: number }) => void
  /** Call this with the globe's rotation speed to detect time-travel threshold */
  onRotationChange: (angularVelocity: number, currentPeriodIndex: number) => TimePeriodId | null
}

const TIME_TRAVEL_VELOCITY_THRESHOLD = 800 // degrees/second (arbitrary fast spin)
const TIME_TRAVEL_COOLDOWN_MS = 2000

export function useGlobeInteraction(
  onTimeTravelForward?: () => void,
  onTimeTravelBackward?: () => void
): UseGlobeInteractionReturn {
  const [lat, setLat] = useState(20)
  const [lng, setLng] = useState(0)
  const [isSpinning, setIsSpinning] = useState(false)

  const lastTimeTravelAt = useRef(0)
  const velocityHistory = useRef<number[]>([])

  const onGlobeClick = useCallback(({ lat, lng }: { lat: number; lng: number }) => {
    setLat(lat)
    setLng(lng)
  }, [])

  const onGlobeMouseMove = useCallback(({ lat, lng }: { lat: number; lng: number }) => {
    setLat(lat)
    setLng(lng)
  }, [])

  const onRotationChange = useCallback(
    (angularVelocity: number, currentPeriodIndex: number): TimePeriodId | null => {
      const absVel = Math.abs(angularVelocity)
      velocityHistory.current.push(absVel)
      if (velocityHistory.current.length > 5) velocityHistory.current.shift()

      // Check average velocity over last 5 frames
      const avgVel =
        velocityHistory.current.reduce((s, v) => s + v, 0) / velocityHistory.current.length

      const now = Date.now()
      if (
        avgVel > TIME_TRAVEL_VELOCITY_THRESHOLD &&
        now - lastTimeTravelAt.current > TIME_TRAVEL_COOLDOWN_MS
      ) {
        lastTimeTravelAt.current = now
        velocityHistory.current = []
        setIsSpinning(true)

        // Positive velocity = spinning right = forward in time
        if (angularVelocity > 0) {
          onTimeTravelForward?.()
          const next = Math.min(currentPeriodIndex + 1, TIME_PERIOD_ORDER.length - 1)
          setTimeout(() => setIsSpinning(false), 1500)
          return TIME_PERIOD_ORDER[next]
        } else {
          onTimeTravelBackward?.()
          const prev = Math.max(currentPeriodIndex - 1, 0)
          setTimeout(() => setIsSpinning(false), 1500)
          return TIME_PERIOD_ORDER[prev]
        }
      }

      return null
    },
    [onTimeTravelForward, onTimeTravelBackward]
  )

  return {
    lat,
    lng,
    isSpinning,
    onGlobeClick,
    onGlobeMouseMove,
    onRotationChange,
  }
}
