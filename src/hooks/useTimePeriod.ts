import { useState, useCallback } from 'react'
import { TIME_PERIODS, TIME_PERIOD_ORDER, type TimePeriodId } from '@/lib/culturalData'

export interface UseTimePeriodReturn {
  currentPeriodId: TimePeriodId
  currentPeriodIndex: number
  setPeriodById: (id: TimePeriodId) => void
  setPeriodByIndex: (index: number) => void
  advancePeriod: () => void
  retreatPeriod: () => void
  periods: typeof TIME_PERIODS
}

export function useTimePeriod(
  initialPeriod: TimePeriodId = 'contemporary',
  onChange?: (id: TimePeriodId) => void
): UseTimePeriodReturn {
  const [currentPeriodId, setCurrentPeriodId] = useState<TimePeriodId>(initialPeriod)

  const setPeriodById = useCallback(
    (id: TimePeriodId) => {
      setCurrentPeriodId(id)
      onChange?.(id)
    },
    [onChange]
  )

  const setPeriodByIndex = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(TIME_PERIOD_ORDER.length - 1, index))
      setPeriodById(TIME_PERIOD_ORDER[clamped])
    },
    [setPeriodById]
  )

  const currentPeriodIndex = TIME_PERIOD_ORDER.indexOf(currentPeriodId)

  const advancePeriod = useCallback(() => {
    setPeriodByIndex(currentPeriodIndex + 1)
  }, [currentPeriodIndex, setPeriodByIndex])

  const retreatPeriod = useCallback(() => {
    setPeriodByIndex(currentPeriodIndex - 1)
  }, [currentPeriodIndex, setPeriodByIndex])

  return {
    currentPeriodId,
    currentPeriodIndex,
    setPeriodById,
    setPeriodByIndex,
    advancePeriod,
    retreatPeriod,
    periods: TIME_PERIODS,
  }
}
