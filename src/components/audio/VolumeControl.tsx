'use client'

import { useCallback } from 'react'

interface VolumeControlProps {
  volume: number
  isPlaying: boolean
  onVolumeChange: (vol: number) => void
  onTogglePlay: () => void
  className?: string
}

export default function VolumeControl({
  volume,
  isPlaying,
  onVolumeChange,
  onTogglePlay,
  className = '',
}: VolumeControlProps) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onVolumeChange(parseFloat(e.target.value))
    },
    [onVolumeChange]
  )

  const volumePercent = Math.round(volume * 100)

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Play / Pause button */}
      <button
        onClick={onTogglePlay}
        className="relative w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-white/50 transition-all duration-200 group flex-shrink-0"
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <>
            {/* Pause icon */}
            <span className="w-[3px] h-3 bg-white rounded-sm mr-0.5" />
            <span className="w-[3px] h-3 bg-white rounded-sm ml-0.5" />
            {/* Active glow ring */}
            <span className="absolute inset-0 rounded-full animate-ping opacity-20 bg-earth-contemporary" />
          </>
        ) : (
          <span
            className="border-t-4 border-b-4 border-l-8 border-transparent border-l-white"
            style={{ marginLeft: '2px' }}
          />
        )}
      </button>

      {/* Volume icon */}
      <button
        onClick={() => onVolumeChange(volume === 0 ? 0.75 : 0)}
        className="text-white/40 hover:text-white/70 transition-colors flex-shrink-0"
        aria-label={volume === 0 ? 'Unmute' : 'Mute'}
      >
        {volume === 0 ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
          </svg>
        ) : volume < 0.5 ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
          </svg>
        )}
      </button>

      {/* Volume slider */}
      <div className="relative flex items-center flex-1 min-w-[60px]">
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={handleChange}
          className="w-full h-1 appearance-none bg-white/20 rounded-full cursor-pointer
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:w-3
            [&::-webkit-slider-thumb]:h-3
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:bg-white
            [&::-webkit-slider-thumb]:cursor-pointer"
          style={{
            background: `linear-gradient(to right, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.8) ${volumePercent}%, rgba(255,255,255,0.2) ${volumePercent}%, rgba(255,255,255,0.2) 100%)`,
          }}
          aria-label="Volume"
        />
      </div>

      {/* Volume percent */}
      <span className="font-mono text-[10px] text-white/40 w-6 text-right flex-shrink-0">
        {volumePercent}
      </span>
    </div>
  )
}
