// ─────────────────────────────────────────────────────────────────────────────
// Approximate GeoJSON polygon boundaries for 22 cultural regions
// These are simplified rectangular/polygonal bounding areas, not exact borders.
// Used for react-globe.gl polygon layer rendering.
// ─────────────────────────────────────────────────────────────────────────────

export interface RegionFeature {
  type: 'Feature'
  properties: {
    id: string
    name: string
    color: string
  }
  geometry: {
    type: 'Polygon'
    coordinates: number[][][]
  }
}

export interface RegionGeoJSON {
  type: 'FeatureCollection'
  features: RegionFeature[]
}

function makeRect(west: number, east: number, south: number, north: number): number[][][] {
  return [
    [
      [west, south],
      [east, south],
      [east, north],
      [west, north],
      [west, south],
    ],
  ]
}

export const REGION_GEOJSON: RegionGeoJSON = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { id: 'china', name: 'China', color: 'rgba(220, 38, 38, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(73, 135, 18, 54) },
    },
    {
      type: 'Feature',
      properties: { id: 'japan', name: 'Japan', color: 'rgba(239, 68, 68, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(129, 146, 31, 46) },
    },
    {
      type: 'Feature',
      properties: { id: 'korea', name: 'Korea', color: 'rgba(248, 113, 113, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(124, 132, 34, 43) },
    },
    {
      type: 'Feature',
      properties: { id: 'india_north', name: 'North India', color: 'rgba(234, 88, 12, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(68, 88, 20, 37) },
    },
    {
      type: 'Feature',
      properties: { id: 'india_south', name: 'South India', color: 'rgba(251, 146, 60, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(74, 84, 8, 20) },
    },
    {
      type: 'Feature',
      properties: { id: 'indonesia', name: 'Indonesia', color: 'rgba(245, 158, 11, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(95, 141, -11, 6) },
    },
    {
      type: 'Feature',
      properties: { id: 'thailand', name: 'Thailand & SE Asia', color: 'rgba(252, 211, 77, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(97, 110, 1, 22) },
    },
    {
      type: 'Feature',
      properties: { id: 'central_asia', name: 'Mongolia & Central Asia', color: 'rgba(132, 204, 22, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(46, 135, 35, 55) },
    },
    {
      type: 'Feature',
      properties: { id: 'arab_world', name: 'Arab World', color: 'rgba(16, 185, 129, 0.3)' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [35, 12], [60, 12], [60, 24], [50, 30], [40, 37], [35, 37], [25, 37],
            [15, 30], [20, 12], [35, 12],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: { id: 'persia', name: 'Persia / Iran', color: 'rgba(5, 150, 105, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(44, 63, 25, 40) },
    },
    {
      type: 'Feature',
      properties: { id: 'turkey', name: 'Turkey', color: 'rgba(52, 211, 153, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(26, 45, 36, 43) },
    },
    {
      type: 'Feature',
      properties: { id: 'west_africa', name: 'West Africa', color: 'rgba(249, 115, 22, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(-18, 15, 4, 20) },
    },
    {
      type: 'Feature',
      properties: { id: 'east_africa', name: 'East Africa', color: 'rgba(234, 179, 8, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(28, 42, -12, 15) },
    },
    {
      type: 'Feature',
      properties: { id: 'north_africa', name: 'North Africa', color: 'rgba(253, 224, 71, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(-18, 37, 15, 38) },
    },
    {
      type: 'Feature',
      properties: { id: 'southern_africa', name: 'Southern Africa', color: 'rgba(251, 191, 36, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(11, 37, -35, -12) },
    },
    {
      type: 'Feature',
      properties: { id: 'western_europe', name: 'Western Europe', color: 'rgba(59, 130, 246, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(-10, 20, 36, 60) },
    },
    {
      type: 'Feature',
      properties: { id: 'eastern_europe', name: 'Eastern Europe', color: 'rgba(99, 102, 241, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(20, 40, 42, 57) },
    },
    {
      type: 'Feature',
      properties: { id: 'nordic_celtic', name: 'Nordic & Celtic', color: 'rgba(147, 197, 253, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(-11, 30, 55, 72) },
    },
    {
      type: 'Feature',
      properties: { id: 'latin_america', name: 'Latin America', color: 'rgba(239, 68, 68, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(-82, -34, -56, 25) },
    },
    {
      type: 'Feature',
      properties: { id: 'north_america', name: 'North America', color: 'rgba(59, 130, 246, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(-140, -52, 25, 72) },
    },
    {
      type: 'Feature',
      properties: { id: 'caribbean', name: 'Caribbean', color: 'rgba(20, 184, 166, 0.3)' },
      geometry: { type: 'Polygon', coordinates: makeRect(-85, -59, 10, 27) },
    },
    {
      type: 'Feature',
      properties: { id: 'oceania', name: 'Pacific & Australia', color: 'rgba(56, 189, 248, 0.3)' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [110, -47], [155, -47], [180, -28], [180, -5],
            [155, 0], [130, 5], [110, -10], [110, -47],
          ],
        ],
      },
    },
  ],
}

export function getFeatureById(id: string): RegionFeature | undefined {
  return REGION_GEOJSON.features.find((f) => f.properties.id === id)
}
