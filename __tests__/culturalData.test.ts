import { describe, it, expect } from 'vitest'
import {
  CULTURAL_REGIONS,
  TIME_PERIODS,
  TIME_PERIOD_ORDER,
  SCALES,
  getRegionById,
  getTimePeriodById,
  getRegionsByProximity,
  type TimePeriodId,
  type ScaleType,
} from '../src/lib/culturalData'

describe('CULTURAL_REGIONS', () => {
  it('contains exactly 22 regions', () => {
    expect(CULTURAL_REGIONS).toHaveLength(22)
  })

  it('every region has a unique id', () => {
    const ids = CULTURAL_REGIONS.map((r) => r.id)
    const unique = new Set(ids)
    expect(unique.size).toBe(ids.length)
  })

  it('every region has valid lat/lng coordinates', () => {
    for (const region of CULTURAL_REGIONS) {
      expect(region.lat).toBeGreaterThanOrEqual(-90)
      expect(region.lat).toBeLessThanOrEqual(90)
      expect(region.lng).toBeGreaterThanOrEqual(-180)
      expect(region.lng).toBeLessThanOrEqual(180)
    }
  })

  it('every region has a valid scale type in SCALES', () => {
    const validScales = Object.keys(SCALES) as ScaleType[]
    for (const region of CULTURAL_REGIONS) {
      expect(validScales).toContain(region.scale)
    }
  })

  it('every region has at least 2 instruments', () => {
    for (const region of CULTURAL_REGIONS) {
      expect(region.instruments.length).toBeGreaterThanOrEqual(2)
    }
  })

  it('every region has a rootNote in MIDI range 36-84', () => {
    for (const region of CULTURAL_REGIONS) {
      expect(region.rootNote).toBeGreaterThanOrEqual(36)
      expect(region.rootNote).toBeLessThanOrEqual(84)
    }
  })

  it('every region has timePeriodData for all 7 periods', () => {
    for (const region of CULTURAL_REGIONS) {
      for (const periodId of TIME_PERIOD_ORDER) {
        expect(region.timePeriodData).toHaveProperty(periodId)
        const data = region.timePeriodData[periodId]
        expect(data.instruments).toBeInstanceOf(Array)
        expect(data.instruments.length).toBeGreaterThanOrEqual(1)
        expect(typeof data.bpm).toBe('number')
        expect(data.bpm).toBeGreaterThan(40)
        expect(data.bpm).toBeLessThan(200)
        expect(typeof data.eraNote).toBe('string')
        expect(data.eraNote.length).toBeGreaterThan(5)
      }
    }
  })

  it('every instrument def has a valid synth type', () => {
    const validSynths = ['pluck', 'fm', 'am', 'membrane', 'metal', 'noise', 'sine', 'triangle']
    for (const region of CULTURAL_REGIONS) {
      for (const periodId of TIME_PERIOD_ORDER) {
        for (const instr of region.timePeriodData[periodId].instruments) {
          expect(validSynths).toContain(instr.synth)
          expect(['melody', 'harmony', 'rhythm', 'drone']).toContain(instr.role)
          expect(typeof instr.name).toBe('string')
          expect(instr.name.length).toBeGreaterThan(0)
        }
      }
    }
  })

  it('contemporary era has >= 3 instrument layers in all regions', () => {
    for (const region of CULTURAL_REGIONS) {
      expect(region.timePeriodData.contemporary.instruments.length).toBeGreaterThanOrEqual(3)
    }
  })

  it('ancient era has at least 1 instrument in all regions', () => {
    for (const region of CULTURAL_REGIONS) {
      expect(region.timePeriodData.ancient.instruments.length).toBeGreaterThanOrEqual(1)
    }
  })
})

describe('TIME_PERIODS', () => {
  it('contains exactly 7 periods', () => {
    expect(TIME_PERIODS).toHaveLength(7)
  })

  it('TIME_PERIOD_ORDER matches TIME_PERIODS order', () => {
    expect(TIME_PERIOD_ORDER).toHaveLength(TIME_PERIODS.length)
    for (let i = 0; i < TIME_PERIODS.length; i++) {
      expect(TIME_PERIODS[i].id).toBe(TIME_PERIOD_ORDER[i])
    }
  })

  it('every period has valid tempoMultiplier between 0.5 and 2.0', () => {
    for (const period of TIME_PERIODS) {
      expect(period.tempoMultiplier).toBeGreaterThan(0.5)
      expect(period.tempoMultiplier).toBeLessThanOrEqual(2.0)
    }
  })

  it('contemporary era has electronic elements', () => {
    const contemporary = TIME_PERIODS.find((p) => p.id === 'contemporary')!
    expect(contemporary.hasElectronic).toBe(true)
  })

  it('ancient era does not have electronic elements', () => {
    const ancient = TIME_PERIODS.find((p) => p.id === 'ancient')!
    expect(ancient.hasElectronic).toBe(false)
  })

  it('ancient era has higher reverb decay than contemporary', () => {
    const ancient = TIME_PERIODS.find((p) => p.id === 'ancient')!
    const contemporary = TIME_PERIODS.find((p) => p.id === 'contemporary')!
    expect(ancient.reverbDecay).toBeGreaterThan(contemporary.reverbDecay)
  })
})

describe('SCALES', () => {
  it('pentatonic has 5 notes', () => {
    expect(SCALES.pentatonic).toHaveLength(5)
  })

  it('major has 7 notes', () => {
    expect(SCALES.major).toHaveLength(7)
  })

  it('slendro intervals are non-integer (microtonal)', () => {
    const hasFloat = SCALES.slendro.some((n) => n !== Math.floor(n))
    expect(hasFloat).toBe(true)
  })

  it('maqamBayati has a quarter-tone (non-integer interval)', () => {
    const hasFloat = SCALES.maqamBayati.some((n) => n !== Math.floor(n))
    expect(hasFloat).toBe(true)
  })

  it('all scale intervals are non-negative', () => {
    for (const [name, intervals] of Object.entries(SCALES)) {
      for (const interval of intervals) {
        expect(interval).toBeGreaterThanOrEqual(0)
      }
    }
  })

  it('all scales start at 0 (root)', () => {
    for (const [name, intervals] of Object.entries(SCALES)) {
      expect(intervals[0]).toBe(0)
    }
  })
})

describe('getRegionById', () => {
  it('finds existing region by id', () => {
    const region = getRegionById('japan')
    expect(region).toBeDefined()
    expect(region?.name).toBe('Japan')
  })

  it('returns undefined for unknown id', () => {
    expect(getRegionById('atlantis')).toBeUndefined()
  })
})

describe('getTimePeriodById', () => {
  it('finds existing time period', () => {
    const period = getTimePeriodById('medieval')
    expect(period).toBeDefined()
    expect(period?.name).toBe('Medieval')
  })

  it('returns undefined for unknown period', () => {
    expect(getTimePeriodById('future' as TimePeriodId)).toBeUndefined()
  })
})

describe('getRegionsByProximity', () => {
  it('returns requested number of regions', () => {
    const results = getRegionsByProximity(0, 0, 3)
    expect(results).toHaveLength(3)
  })

  it('blend weights sum to approximately 1', () => {
    const results = getRegionsByProximity(35, 105, 3) // Near China
    const total = results.reduce((s, r) => s + r.weight, 0)
    expect(total).toBeCloseTo(1, 2)
  })

  it('closest region has highest weight', () => {
    const results = getRegionsByProximity(36, 138, 3) // Near Japan
    expect(results[0].region.id).toBe('japan')
    expect(results[0].weight).toBeGreaterThan(results[1].weight)
  })

  it('returns correct primary region for known coordinates', () => {
    // Test a few well-known coordinates
    const coordinates = [
      { lat: 35, lng: 105, expected: 'china' },
      { lat: 36, lng: 138, expected: 'japan' },
      { lat: 28, lng: 77, expected: 'india_north' },
      { lat: 12, lng: -5, expected: 'west_africa' },
    ]

    for (const { lat, lng, expected } of coordinates) {
      const results = getRegionsByProximity(lat, lng, 1)
      expect(results[0].region.id).toBe(expected)
    }
  })

  it('all weights are positive', () => {
    const results = getRegionsByProximity(0, 0, 5)
    for (const r of results) {
      expect(r.weight).toBeGreaterThan(0)
    }
  })
})
