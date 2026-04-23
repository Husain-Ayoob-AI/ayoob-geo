import { describe, it, expect } from 'vitest'
import { REGION_GEOJSON, getFeatureById } from '../src/lib/regionGeoJSON'
import { CULTURAL_REGIONS } from '../src/lib/culturalData'

describe('REGION_GEOJSON', () => {
  it('is a valid GeoJSON FeatureCollection', () => {
    expect(REGION_GEOJSON.type).toBe('FeatureCollection')
    expect(Array.isArray(REGION_GEOJSON.features)).toBe(true)
  })

  it('has exactly 22 features', () => {
    expect(REGION_GEOJSON.features).toHaveLength(22)
  })

  it('every feature is a valid GeoJSON Feature', () => {
    for (const feature of REGION_GEOJSON.features) {
      expect(feature.type).toBe('Feature')
      expect(feature.geometry.type).toBe('Polygon')
      expect(feature.properties).toBeDefined()
      expect(typeof feature.properties.id).toBe('string')
      expect(typeof feature.properties.name).toBe('string')
      expect(typeof feature.properties.color).toBe('string')
    }
  })

  it('every feature polygon has valid coordinate structure', () => {
    for (const feature of REGION_GEOJSON.features) {
      const coords = feature.geometry.coordinates
      expect(Array.isArray(coords)).toBe(true)
      expect(coords.length).toBeGreaterThanOrEqual(1)

      // Outer ring
      const ring = coords[0]
      expect(Array.isArray(ring)).toBe(true)
      expect(ring.length).toBeGreaterThanOrEqual(4)

      // Each point has [lng, lat]
      for (const point of ring) {
        expect(point).toHaveLength(2)
        const [lng, lat] = point
        expect(lng).toBeGreaterThanOrEqual(-180)
        expect(lng).toBeLessThanOrEqual(180)
        expect(lat).toBeGreaterThanOrEqual(-90)
        expect(lat).toBeLessThanOrEqual(90)
      }

      // Ring must be closed (first and last point same)
      const first = ring[0]
      const last = ring[ring.length - 1]
      expect(first[0]).toBe(last[0])
      expect(first[1]).toBe(last[1])
    }
  })

  it('every cultural region has a corresponding GeoJSON feature', () => {
    const featureIds = new Set(REGION_GEOJSON.features.map((f) => f.properties.id))
    for (const region of CULTURAL_REGIONS) {
      expect(featureIds).toContain(region.id)
    }
  })

  it('feature ids have no duplicates', () => {
    const ids = REGION_GEOJSON.features.map((f) => f.properties.id)
    const unique = new Set(ids)
    expect(unique.size).toBe(ids.length)
  })
})

describe('getFeatureById', () => {
  it('finds existing feature', () => {
    const feature = getFeatureById('japan')
    expect(feature).toBeDefined()
    expect(feature?.properties.name).toBe('Japan')
  })

  it('returns undefined for unknown id', () => {
    expect(getFeatureById('atlantis')).toBeUndefined()
  })
})
