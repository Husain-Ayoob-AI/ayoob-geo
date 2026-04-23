/**
 * Extended region detection tests:
 * - Every named world region detects correctly from a coord near its center
 * - Edge cases: poles, antimeridian, equator
 * - Boundary blending behaviour
 * - GeoJSON polygon-center consistency with culturalData lat/lng
 */

import { describe, it, expect } from 'vitest'
import { CULTURAL_REGIONS, getRegionsByProximity } from '../src/lib/culturalData'
import { REGION_GEOJSON } from '../src/lib/regionGeoJSON'

// ─── Every region center resolves to itself ────────────────────────────────────

describe('region self-detection (center coordinates)', () => {
  it('every region is detected as the top result from its own center', () => {
    for (const region of CULTURAL_REGIONS) {
      const results = getRegionsByProximity(region.lat, region.lng, 1)
      expect(results[0].region.id).toBe(region.id)
    }
  })

  it('top-1 result always has weight >= 0.5 at its own center', () => {
    // A region that is the closest point should dominate the blend
    for (const region of CULTURAL_REGIONS) {
      const results = getRegionsByProximity(region.lat, region.lng, 3)
      expect(results[0].weight).toBeGreaterThan(0.5)
    }
  })
})

// ─── Specific well-known coordinate checks ─────────────────────────────────────

describe('specific coordinate → region mapping', () => {
  const testCases: Array<{ lat: number; lng: number; expected: string; label: string }> = [
    { lat: 35.68, lng: 139.69, expected: 'japan',           label: 'Tokyo, Japan' },
    { lat: 35,    lng: 105,    expected: 'china',            label: 'Central China' },
    { lat: 28.61, lng: 77.21,  expected: 'india_north',     label: 'New Delhi, India' },
    { lat: 18.48, lng: -69.93, expected: 'caribbean',       label: 'Santo Domingo, Caribbean' },
    { lat: -26.2, lng: 28.04,  expected: 'southern_africa', label: 'Johannesburg, Southern Africa' },
    { lat: 41.01, lng: 28.98,  expected: 'turkey',          label: 'Istanbul, Turkey' },
    { lat: 59.95, lng: 30.32,  expected: 'eastern_europe',  label: 'St. Petersburg, Russia' },
    { lat: 12.37, lng: -1.53,  expected: 'west_africa',     label: 'Ouagadougou, Burkina Faso' },
  ]

  for (const tc of testCases) {
    it(`${tc.label} (${tc.lat}, ${tc.lng}) → ${tc.expected}`, () => {
      const results = getRegionsByProximity(tc.lat, tc.lng, 1)
      expect(results[0].region.id).toBe(tc.expected)
    })
  }
})

// ─── Edge coordinates ─────────────────────────────────────────────────────────

describe('edge coordinate handling', () => {
  it('North Pole (90, 0) returns a result without throwing', () => {
    expect(() => getRegionsByProximity(90, 0, 3)).not.toThrow()
    const results = getRegionsByProximity(90, 0, 3)
    expect(results).toHaveLength(3)
  })

  it('South Pole (-90, 0) returns a result without throwing', () => {
    expect(() => getRegionsByProximity(-90, 0, 3)).not.toThrow()
    const results = getRegionsByProximity(-90, 0, 3)
    expect(results).toHaveLength(3)
  })

  it('antimeridian edge (0, 180) returns a result without throwing', () => {
    expect(() => getRegionsByProximity(0, 180, 3)).not.toThrow()
  })

  it('antimeridian edge (0, -180) returns a result without throwing', () => {
    expect(() => getRegionsByProximity(0, -180, 3)).not.toThrow()
  })

  it('requesting more regions than exist returns all 22 without error', () => {
    const results = getRegionsByProximity(0, 0, 100)
    expect(results).toHaveLength(CULTURAL_REGIONS.length)
  })

  it('requesting 0 regions returns an empty array', () => {
    const results = getRegionsByProximity(0, 0, 0)
    expect(results).toHaveLength(0)
  })
})

// ─── Blend weight properties ──────────────────────────────────────────────────

describe('blend weight properties', () => {
  it('weights sum to 1 for n=1 through n=5', () => {
    for (let n = 1; n <= 5; n++) {
      const results = getRegionsByProximity(20, 80, n)
      const sum = results.reduce((s, r) => s + r.weight, 0)
      expect(sum).toBeCloseTo(1, 4)
    }
  })

  it('results are sorted by ascending distance', () => {
    const results = getRegionsByProximity(0, 0, 10)
    for (let i = 0; i < results.length - 1; i++) {
      expect(results[i].distance).toBeLessThanOrEqual(results[i + 1].distance)
    }
  })

  it('the primary region always has the highest weight', () => {
    const results = getRegionsByProximity(36, 138, 5)
    for (let i = 1; i < results.length; i++) {
      expect(results[0].weight).toBeGreaterThanOrEqual(results[i].weight)
    }
  })

  it('distance values are non-negative', () => {
    const results = getRegionsByProximity(0, 0, CULTURAL_REGIONS.length)
    for (const r of results) {
      expect(r.distance).toBeGreaterThanOrEqual(0)
    }
  })
})

// ─── GeoJSON polygon-center consistency ──────────────────────────────────────

describe('GeoJSON feature consistency with culturalData', () => {
  it('every GeoJSON feature id matches a culturalData region id', () => {
    const regionIds = new Set(CULTURAL_REGIONS.map((r) => r.id))
    for (const feature of REGION_GEOJSON.features) {
      expect(regionIds).toContain(feature.properties.id)
    }
  })

  it('culturalData region center lat/lng lies within its GeoJSON bounding box', () => {
    for (const feature of REGION_GEOJSON.features) {
      const region = CULTURAL_REGIONS.find((r) => r.id === feature.properties.id)
      if (!region) continue

      const ring = feature.geometry.coordinates[0]
      const lngs = ring.map((p: number[]) => p[0])
      const lats = ring.map((p: number[]) => p[1])

      const minLng = Math.min(...lngs)
      const maxLng = Math.max(...lngs)
      const minLat = Math.min(...lats)
      const maxLat = Math.max(...lats)

      // Region center should be inside its own polygon bounding box
      expect(region.lng).toBeGreaterThanOrEqual(minLng - 1)
      expect(region.lng).toBeLessThanOrEqual(maxLng + 1)
      expect(region.lat).toBeGreaterThanOrEqual(minLat - 1)
      expect(region.lat).toBeLessThanOrEqual(maxLat + 1)
    }
  })

  it('all GeoJSON polygon rings have at least 5 coordinates', () => {
    for (const feature of REGION_GEOJSON.features) {
      const ring = feature.geometry.coordinates[0]
      expect(ring.length).toBeGreaterThanOrEqual(5)
    }
  })
})
