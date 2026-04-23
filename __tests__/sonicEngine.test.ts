import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { SCALES, CULTURAL_REGIONS, getRegionsByProximity } from '../src/lib/culturalData'

// The audio engine uses Tone.js which requires a DOM/AudioContext.
// We test only the pure logic functions here — not the Tone.js synthesis.

describe('Scale system completeness', () => {
  it('all 22 regions reference a defined scale', () => {
    const definedScales = Object.keys(SCALES)
    for (const region of CULTURAL_REGIONS) {
      expect(definedScales).toContain(region.scale)
    }
  })

  it('pentatonic scale has 5 intervals', () => {
    expect(SCALES.pentatonic).toHaveLength(5)
  })

  it('blues scale has 6 intervals', () => {
    expect(SCALES.blues).toHaveLength(6)
  })

  it('slendro scale has 5 non-western intervals', () => {
    expect(SCALES.slendro).toHaveLength(5)
    // slendro is non-12TET — intervals should be fractional
    const nonInteger = SCALES.slendro.filter((n) => n !== Math.floor(n))
    expect(nonInteger.length).toBeGreaterThan(0)
  })
})

describe('Region proximity calculation', () => {
  it('returns regions sorted by proximity', () => {
    // Stand in the middle of Japan (lat 36, lng 138)
    const results = getRegionsByProximity(36, 138, 5)
    expect(results[0].region.id).toBe('japan')

    // Verify sorted by ascending distance
    for (let i = 0; i < results.length - 1; i++) {
      expect(results[i].distance).toBeLessThanOrEqual(results[i + 1].distance)
    }
  })

  it('weights are normalized to sum to 1', () => {
    const N = 4
    const results = getRegionsByProximity(0, 20, N)
    const sum = results.reduce((acc, r) => acc + r.weight, 0)
    expect(sum).toBeCloseTo(1, 4)
  })

  it('a point on a region center returns that region as primary', () => {
    for (const region of CULTURAL_REGIONS) {
      const results = getRegionsByProximity(region.lat, region.lng, 1)
      expect(results[0].region.id).toBe(region.id)
    }
  })

  it('a border between two regions gives both positive weights', () => {
    // Midpoint between China and Japan
    const midLat = (35 + 36) / 2
    const midLng = (105 + 138) / 2
    const results = getRegionsByProximity(midLat, midLng, 3)
    const chineseOrJapanese = results.filter(
      (r) => r.region.id === 'china' || r.region.id === 'japan'
    )
    expect(chineseOrJapanese.length).toBeGreaterThanOrEqual(2)
    for (const r of chineseOrJapanese) {
      expect(r.weight).toBeGreaterThan(0)
    }
  })
})

describe('Time period data completeness', () => {
  const PERIOD_IDS = ['ancient', 'classical', 'medieval', 'renaissance', 'industrial', 'modern', 'contemporary']

  it('every region has all 7 time period entries', () => {
    for (const region of CULTURAL_REGIONS) {
      for (const periodId of PERIOD_IDS) {
        expect(region.timePeriodData).toHaveProperty(periodId)
      }
    }
  })

  it('contemporary period always has the most or equal instruments vs ancient', () => {
    for (const region of CULTURAL_REGIONS) {
      const ancientCount = region.timePeriodData.ancient.instruments.length
      const contemporaryCount = region.timePeriodData.contemporary.instruments.length
      expect(contemporaryCount).toBeGreaterThanOrEqual(ancientCount)
    }
  })

  it('BPM increases from ancient to contemporary for most regions', () => {
    let increasingCount = 0
    for (const region of CULTURAL_REGIONS) {
      const ancientBPM = region.timePeriodData.ancient.bpm
      const contemporaryBPM = region.timePeriodData.contemporary.bpm
      if (contemporaryBPM > ancientBPM) increasingCount++
    }
    // At least 80% of regions should have increasing BPM
    expect(increasingCount / CULTURAL_REGIONS.length).toBeGreaterThan(0.8)
  })
})

describe('Instrument diversity', () => {
  it('at least 10 regions have distinct primary instruments', () => {
    const primaryInstruments = new Set<string>()
    for (const region of CULTURAL_REGIONS) {
      const contemp = region.timePeriodData.contemporary.instruments
      if (contemp.length > 0) {
        primaryInstruments.add(contemp[0].name.toLowerCase())
      }
    }
    expect(primaryInstruments.size).toBeGreaterThanOrEqual(10)
  })

  it('string synths (pluck/fm) are used in at least 10 regions', () => {
    let count = 0
    for (const region of CULTURAL_REGIONS) {
      const hasString = region.timePeriodData.contemporary.instruments.some(
        (i) => i.synth === 'pluck' || i.synth === 'fm'
      )
      if (hasString) count++
    }
    expect(count).toBeGreaterThanOrEqual(10)
  })

  it('membrane/percussion synths are used in at least 8 regions', () => {
    let count = 0
    for (const region of CULTURAL_REGIONS) {
      const hasDrum = Object.values(region.timePeriodData).some((data) =>
        data.instruments.some((i) => i.synth === 'membrane')
      )
      if (hasDrum) count++
    }
    expect(count).toBeGreaterThanOrEqual(8)
  })

  it('drone role exists in at least 5 regions for contemporary era', () => {
    let count = 0
    for (const region of CULTURAL_REGIONS) {
      const hasDrone = region.timePeriodData.contemporary.instruments.some(
        (i) => i.role === 'drone'
      )
      if (hasDrone) count++
    }
    expect(count).toBeGreaterThanOrEqual(5)
  })
})
