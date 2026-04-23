'use client'

import React, { useRef, useEffect, useCallback, useState } from 'react'
import dynamic from 'next/dynamic'
import type { GlobeMethods } from 'react-globe.gl'
import { REGION_GEOJSON, type RegionFeature } from '@/lib/regionGeoJSON'
import type { TimePeriodId } from '@/lib/culturalData'
import { TIME_PERIODS } from '@/lib/culturalData'

// react-globe.gl MUST be dynamically imported with ssr: false
const Globe = dynamic(() => import('react-globe.gl'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center w-full h-full bg-void">
      <div className="text-center">
        <div className="w-16 h-16 border-2 border-earth-contemporary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-white/60 font-mono text-sm tracking-widest">LOADING EARTH...</p>
      </div>
    </div>
  ),
})

interface CulturalGlobeProps {
  onPositionChange: (lat: number, lng: number) => void
  onTimeTravelTrigger?: (direction: 'forward' | 'backward') => void
  activeTimePeriod: TimePeriodId
  activeRegionIds: string[]
  className?: string
}

// Globe texture URLs (served from three-globe CDN via unpkg)
const GLOBE_IMAGE_URL = 'https://unpkg.com/three-globe@2.31.1/example/img/earth-blue-marble.jpg'
const BUMP_IMAGE_URL = 'https://unpkg.com/three-globe@2.31.1/example/img/earth-topology.png'
const BACKGROUND_IMAGE_URL = 'https://unpkg.com/three-globe@2.31.1/example/img/night-sky.png'

// Spin velocity tracking for time-travel feature
let lastRotationLng = 0
let lastRotationTime = Date.now()
let rotationVelocity = 0

const TIME_TRAVEL_THRESHOLD = 600 // angular speed threshold (degrees/sec)
const TIME_TRAVEL_COOLDOWN = 2500 // ms between era changes

export default function CulturalGlobe({
  onPositionChange,
  onTimeTravelTrigger,
  activeTimePeriod,
  activeRegionIds,
  className = '',
}: CulturalGlobeProps) {
  const globeRef = useRef<GlobeMethods | undefined>(undefined)
  const lastTimeTravelRef = useRef(0)
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  const currentPeriod = TIME_PERIODS.find((p) => p.id === activeTimePeriod)

  // Responsive sizing
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        })
      }
    }
    updateSize()
    const ro = new ResizeObserver(updateSize)
    if (containerRef.current) ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [])

  // Set initial camera position
  useEffect(() => {
    if (globeRef.current) {
      globeRef.current.pointOfView({ lat: 20, lng: 0, altitude: 2.5 }, 1000)
      // Gentle auto-rotate
      const controls = globeRef.current.controls()
      controls.autoRotate = true
      controls.autoRotateSpeed = 0.3
    }
  }, [dimensions.width]) // Re-run after globe mounts

  // Handle globe click / hover → detect region
  const handleGlobeClick = useCallback(
    ({ lat, lng }: { lat: number; lng: number }) => {
      onPositionChange(lat, lng)
    },
    [onPositionChange]
  )

  // Track globe drag velocity for time-travel feature
  // We hook into the container's mousemove and detect fast horizontal drags
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const onMouseMove = (e: MouseEvent) => {
      const now = Date.now()
      const dt = (now - lastRotationTime) / 1000
      if (dt > 0 && dt < 0.1) {
        rotationVelocity = e.movementX / dt
      }
      lastRotationTime = now

      if (
        Math.abs(rotationVelocity) > TIME_TRAVEL_THRESHOLD &&
        now - lastTimeTravelRef.current > TIME_TRAVEL_COOLDOWN
      ) {
        lastTimeTravelRef.current = now
        const direction = rotationVelocity > 0 ? 'forward' : 'backward'
        onTimeTravelTrigger?.(direction)
        rotationVelocity = 0
      }
    }

    container.addEventListener('mousemove', onMouseMove)
    return () => container.removeEventListener('mousemove', onMouseMove)
  }, [onTimeTravelTrigger])

  // Color polygon regions based on active/hovered state
  const getPolygonCapColor = useCallback(
    (feature: object) => {
      const f = feature as RegionFeature
      const id = f.properties.id
      const isActive = activeRegionIds.includes(id)
      const isHovered = hoveredRegion === id

      if (isHovered) return f.properties.color.replace('0.3', '0.7')
      if (isActive) return f.properties.color.replace('0.3', '0.5')
      return f.properties.color
    },
    [activeRegionIds, hoveredRegion]
  )

  const getPolygonSideColor = useCallback(
    (feature: object) => {
      const f = feature as RegionFeature
      const isActive = activeRegionIds.includes(f.properties.id)
      return isActive ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.05)'
    },
    [activeRegionIds]
  )

  const getPolygonStrokeColor = useCallback(
    (feature: object) => {
      const f = feature as RegionFeature
      const isActive = activeRegionIds.includes(f.properties.id)
      const isHovered = hoveredRegion === f.properties.id
      if (isHovered || isActive) return 'rgba(255,255,255,0.6)'
      return 'rgba(255,255,255,0.15)'
    },
    [activeRegionIds, hoveredRegion]
  )

  const handlePolygonHover = useCallback((feature: object | null) => {
    if (feature) {
      const f = feature as RegionFeature
      setHoveredRegion(f.properties.id)
    } else {
      setHoveredRegion(null)
    }
  }, [])

  if (dimensions.width === 0) {
    return (
      <div ref={containerRef} className={`w-full h-full ${className}`}>
        <div className="flex items-center justify-center w-full h-full bg-void">
          <div className="w-16 h-16 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        </div>
      </div>
    )
  }

  return (
    <div ref={containerRef} className={`w-full h-full ${className}`}>
      <Globe
        ref={globeRef as React.MutableRefObject<GlobeMethods | undefined>}
        width={dimensions.width}
        height={dimensions.height}
        // Real Earth textures
        globeImageUrl={GLOBE_IMAGE_URL}
        bumpImageUrl={BUMP_IMAGE_URL}
        backgroundImageUrl={BACKGROUND_IMAGE_URL}
        // Cultural region polygon overlays
        polygonsData={REGION_GEOJSON.features}
        polygonCapColor={getPolygonCapColor}
        polygonSideColor={getPolygonSideColor}
        polygonStrokeColor={getPolygonStrokeColor}
        polygonAltitude={(feature: object) => {
          const f = feature as RegionFeature
          return activeRegionIds.includes(f.properties.id) ? 0.004 : 0.001
        }}
        onPolygonHover={handlePolygonHover}
        polygonLabel={(feature: object) => {
          const f = feature as RegionFeature
          return `<div style="background:rgba(0,0,0,0.8);padding:8px 12px;border-radius:8px;font-family:monospace;font-size:12px;color:white;border:1px solid rgba(255,255,255,0.2)">
            <strong>${f.properties.name}</strong>
          </div>`
        }}
        // Interaction — click to set position; hover handled via polygon events
        onGlobeClick={handleGlobeClick}
        // Atmosphere
        showAtmosphere
        atmosphereColor={currentPeriod?.color ?? '#4a9eff'}
        atmosphereAltitude={0.12}
      />
    </div>
  )
}
