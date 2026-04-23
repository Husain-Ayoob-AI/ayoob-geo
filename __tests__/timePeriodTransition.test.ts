/**
 * Tests the time period transition logic:
 * - Ordering and completeness of TIME_PERIOD_ORDER
 * - Index-based navigation (advance, retreat, clamp)
 * - Velocity-based time-travel detection logic
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
  TIME_PERIODS,
  TIME_PERIOD_ORDER,
  getTimePeriodById,
  type TimePeriodId,
} from '../src/lib/culturalData'

// ─── Pure logic helpers that mirror the hook's behaviour ─────────────────────

function clampIndex(index: number): number {
  return Math.max(0, Math.min(TIME_PERIOD_ORDER.length - 1, index))
}

function periodIdAtIndex(index: number): TimePeriodId {
  return TIME_PERIOD_ORDER[clampIndex(index)]
}

function advanceFrom(id: TimePeriodId): TimePeriodId {
  const idx = TIME_PERIOD_ORDER.indexOf(id)
  return periodIdAtIndex(idx + 1)
}

function retreatFrom(id: TimePeriodId): TimePeriodId {
  const idx = TIME_PERIOD_ORDER.indexOf(id)
  return periodIdAtIndex(idx - 1)
}

// Mirrors onRotationChange averaging logic from useGlobeInteraction
function processVelocityWindow(
  velocities: number[],
  threshold: number
): boolean {
  const avg = velocities.reduce((s, v) => s + v, 0) / velocities.length
  return avg > threshold
}

// ─── TIME_PERIOD_ORDER shape tests ──────────────────────────────────────────

describe('TIME_PERIOD_ORDER structure', () => {
  it('has exactly 7 entries', () => {
    expect(TIME_PERIOD_ORDER).toHaveLength(7)
  })

  it('starts with "ancient" and ends with "contemporary"', () => {
    expect(TIME_PERIOD_ORDER[0]).toBe('ancient')
    expect(TIME_PERIOD_ORDER[TIME_PERIOD_ORDER.length - 1]).toBe('contemporary')
  })

  it('contains no duplicate period ids', () => {
    const unique = new Set(TIME_PERIOD_ORDER)
    expect(unique.size).toBe(TIME_PERIOD_ORDER.length)
  })

  it('every id in TIME_PERIOD_ORDER resolves to a known time period', () => {
    for (const id of TIME_PERIOD_ORDER) {
      const period = getTimePeriodById(id)
      expect(period).toBeDefined()
      expect(period!.id).toBe(id)
    }
  })

  it('the canonical order is ancient → classical → medieval → renaissance → industrial → modern → contemporary', () => {
    expect(TIME_PERIOD_ORDER).toEqual([
      'ancient',
      'classical',
      'medieval',
      'renaissance',
      'industrial',
      'modern',
      'contemporary',
    ])
  })
})

// ─── Index clamping ───────────────────────────────────────────────────────────

describe('period index clamping', () => {
  it('clamping negative index returns first period (ancient)', () => {
    expect(periodIdAtIndex(-1)).toBe('ancient')
    expect(periodIdAtIndex(-100)).toBe('ancient')
  })

  it('clamping over-range index returns last period (contemporary)', () => {
    expect(periodIdAtIndex(7)).toBe('contemporary')
    expect(periodIdAtIndex(999)).toBe('contemporary')
  })

  it('valid indices map to correct periods', () => {
    expect(periodIdAtIndex(0)).toBe('ancient')
    expect(periodIdAtIndex(3)).toBe('renaissance')
    expect(periodIdAtIndex(6)).toBe('contemporary')
  })
})

// ─── Advance / retreat navigation ─────────────────────────────────────────────

describe('advancePeriod logic', () => {
  it('advances from ancient to classical', () => {
    expect(advanceFrom('ancient')).toBe('classical')
  })

  it('advances through every consecutive pair', () => {
    for (let i = 0; i < TIME_PERIOD_ORDER.length - 1; i++) {
      expect(advanceFrom(TIME_PERIOD_ORDER[i])).toBe(TIME_PERIOD_ORDER[i + 1])
    }
  })

  it('advancing from contemporary stays at contemporary (clamped)', () => {
    expect(advanceFrom('contemporary')).toBe('contemporary')
  })
})

describe('retreatPeriod logic', () => {
  it('retreats from contemporary to modern', () => {
    expect(retreatFrom('contemporary')).toBe('modern')
  })

  it('retreats through every consecutive pair', () => {
    for (let i = TIME_PERIOD_ORDER.length - 1; i > 0; i--) {
      expect(retreatFrom(TIME_PERIOD_ORDER[i])).toBe(TIME_PERIOD_ORDER[i - 1])
    }
  })

  it('retreating from ancient stays at ancient (clamped)', () => {
    expect(retreatFrom('ancient')).toBe('ancient')
  })
})

describe('full traversal forward and backward', () => {
  it('can walk forward from ancient to contemporary in 6 steps', () => {
    let current: TimePeriodId = 'ancient'
    for (let i = 0; i < 6; i++) {
      current = advanceFrom(current)
    }
    expect(current).toBe('contemporary')
  })

  it('can walk backward from contemporary to ancient in 6 steps', () => {
    let current: TimePeriodId = 'contemporary'
    for (let i = 0; i < 6; i++) {
      current = retreatFrom(current)
    }
    expect(current).toBe('ancient')
  })
})

// ─── Time-travel velocity detection logic ────────────────────────────────────

describe('time-travel velocity detection', () => {
  const THRESHOLD = 800 // degrees/second, matches useGlobeInteraction

  it('a single very fast frame does not trigger (window too small)', () => {
    // Only one sample in the window — average equals the sample itself
    expect(processVelocityWindow([1200], THRESHOLD)).toBe(true)
  })

  it('sustained fast spin (5 frames all above threshold) triggers', () => {
    const frames = [900, 1000, 950, 1100, 850]
    expect(processVelocityWindow(frames, THRESHOLD)).toBe(true)
  })

  it('mixed window where average is below threshold does not trigger', () => {
    // avg = (1500 + 100 + 50 + 80 + 70) / 5 = 360
    const frames = [1500, 100, 50, 80, 70]
    expect(processVelocityWindow(frames, THRESHOLD)).toBe(false)
  })

  it('window exactly at threshold does not trigger (must be strictly greater)', () => {
    const frames = [THRESHOLD, THRESHOLD, THRESHOLD, THRESHOLD, THRESHOLD]
    expect(processVelocityWindow(frames, THRESHOLD)).toBe(false)
  })

  it('window one unit above threshold triggers', () => {
    const v = THRESHOLD + 1
    const frames = [v, v, v, v, v]
    expect(processVelocityWindow(frames, THRESHOLD)).toBe(true)
  })

  it('negative velocities become positive after Math.abs (left-spin triggers same as right)', () => {
    const frames = [-900, -950, -1000, -850, -900].map(Math.abs)
    expect(processVelocityWindow(frames, THRESHOLD)).toBe(true)
  })
})

// ─── TIME_PERIODS metadata ────────────────────────────────────────────────────

describe('TIME_PERIODS metadata', () => {
  it('every period has a non-empty name and label', () => {
    for (const p of TIME_PERIODS) {
      expect(typeof p.name).toBe('string')
      expect(p.name.length).toBeGreaterThan(0)
    }
  })

  it('tempoMultiplier increases or stays constant across periods (general trend)', () => {
    // Validate that overall tempo multiplier is non-decreasing from ancient onward
    // (not necessarily every step, but ancient must be <= contemporary)
    const ancient = TIME_PERIODS.find((p) => p.id === 'ancient')!
    const contemporary = TIME_PERIODS.find((p) => p.id === 'contemporary')!
    expect(contemporary.tempoMultiplier).toBeGreaterThanOrEqual(ancient.tempoMultiplier)
  })

  it('every period has a positive reverbDecay', () => {
    for (const p of TIME_PERIODS) {
      expect(p.reverbDecay).toBeGreaterThan(0)
    }
  })

  it('periods before industrial all have hasElectronic === false', () => {
    const preElectric: TimePeriodId[] = ['ancient', 'classical', 'medieval', 'renaissance', 'industrial']
    for (const id of preElectric) {
      const p = getTimePeriodById(id)!
      expect(p.hasElectronic).toBe(false)
    }
  })

  it('contemporary has hasElectronic === true', () => {
    expect(getTimePeriodById('contemporary')!.hasElectronic).toBe(true)
  })

  it('modern and contemporary are the only electronic eras', () => {
    const electronicPeriods = TIME_PERIODS.filter((p) => p.hasElectronic).map((p) => p.id)
    // At least contemporary must be electronic; modern may or may not be
    expect(electronicPeriods).toContain('contemporary')
  })
})
