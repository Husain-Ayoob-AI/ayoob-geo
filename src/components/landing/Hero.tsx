'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'

// Lightweight mini-globe for the hero (same library, smaller)
const MiniGlobe = dynamic(() => import('react-globe.gl'), { ssr: false })

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    async function animate() {
      const { gsap } = await import('gsap')
      if (!titleRef.current) return

      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
      )
    }
    animate()
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background globe */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
        <MiniGlobe
          width={900}
          height={900}
          globeImageUrl="https://unpkg.com/three-globe@2.31.1/example/img/earth-blue-marble.jpg"
          backgroundImageUrl="//unpkg.com/three-globe@2.31.1/example/img/night-sky.png"
          showAtmosphere
          atmosphereColor="#00F0FF"
          atmosphereAltitude={0.15}
        />
      </div>

      {/* Radial gradient vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#050510_80%)]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <p className="font-mono text-[11px] tracking-[0.4em] text-earth-contemporary mb-6 animate-fade-in uppercase">
          The Planet as a Cultural Instrument Through Time
        </p>

        {/* Main headline */}
        <h1
          ref={titleRef}
          className="font-clash text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-none tracking-tight mb-6"
          style={{ textShadow: '0 0 80px rgba(0,240,255,0.3)' }}
        >
          HEAR THE WORLD
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-earth-contemporary via-blue-300 to-earth-contemporary">
            THROUGH TIME
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-white/60 text-lg md:text-xl font-sans mb-10 max-w-2xl mx-auto leading-relaxed">
          Navigate a living Earth globe and hear the music of 22 cultural regions evolve
          across 7 historical eras — from ancient ritual to contemporary electronic.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
          <Link
            href="/play"
            className="group relative px-8 py-4 rounded-xl font-mono text-sm tracking-[0.2em] uppercase text-black bg-earth-contemporary hover:bg-white transition-all duration-300 font-bold shadow-[0_0_30px_rgba(0,240,255,0.4)]"
          >
            Play the Earth
            <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">→</span>
          </Link>
          <Link
            href="/about"
            className="px-8 py-4 rounded-xl font-mono text-sm tracking-[0.2em] uppercase text-white/70 border border-white/20 hover:border-white/50 hover:text-white transition-all duration-300"
          >
            Learn More
          </Link>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-center gap-8 mt-12 text-center">
          {[
            { num: '22', label: 'Cultural Regions' },
            { num: '7', label: 'Time Periods' },
            { num: '∞', label: 'Compositions' },
          ].map(({ num, label }) => (
            <div key={label}>
              <p className="font-clash text-2xl text-earth-contemporary font-bold">{num}</p>
              <p className="font-mono text-[10px] text-white/40 tracking-widest uppercase mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <p className="font-mono text-[10px] text-white/30 tracking-widest uppercase">Scroll</p>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </section>
  )
}
