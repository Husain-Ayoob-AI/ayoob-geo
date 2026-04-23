'use client'

import { TIME_PERIODS } from '@/lib/culturalData'
import { CULTURAL_REGIONS } from '@/lib/culturalData'

export default function ConceptSection() {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-20">
          <p className="font-mono text-[11px] tracking-[0.4em] text-earth-contemporary mb-4 uppercase">
            How It Works
          </p>
          <h2 className="font-clash text-4xl md:text-5xl font-bold text-white">
            Three Axes of Discovery
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {/* Axis 1: Culture */}
          <div className="group p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/8 hover:border-earth-contemporary/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-earth-contemporary/20 flex items-center justify-center mb-5 group-hover:bg-earth-contemporary/30 transition-colors">
              <span className="text-2xl">🌍</span>
            </div>
            <h3 className="font-clash text-xl font-bold text-white mb-3">Culture</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Spin the globe to any region. 22 cultural zones — from the gamelan islands of
              Indonesia to the Kora groves of West Africa — each with its own instruments,
              scales, and rhythmic DNA.
            </p>
          </div>

          {/* Axis 2: Time */}
          <div className="group p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/8 hover:border-amber-400/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-amber-400/20 flex items-center justify-center mb-5 group-hover:bg-amber-400/30 transition-colors">
              <span className="text-2xl">⏳</span>
            </div>
            <h3 className="font-clash text-xl font-bold text-white mb-3">Time</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Dial through 7 historical eras. Watch the guqin give way to the electric guitar,
              ritual cave echoes fade into studio clarity. Or just flick the globe fast — and
              time-travel.
            </p>
          </div>

          {/* Axis 3: Sound */}
          <div className="group p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/8 hover:border-purple-400/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-purple-400/20 flex items-center justify-center mb-5 group-hover:bg-purple-400/30 transition-colors">
              <span className="text-2xl">🎶</span>
            </div>
            <h3 className="font-clash text-xl font-bold text-white mb-3">Sound</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Real-time Web Audio synthesis. Quarter-tone Arabic maqams, gamelan slendro tuning,
              mbira interlocking patterns — all generated live, all blending as you cross
              cultural boundaries.
            </p>
          </div>
        </div>

        {/* Time period timeline */}
        <div className="mb-24">
          <h3 className="font-clash text-2xl font-bold text-white text-center mb-12">
            7 Eras of Human Music
          </h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="grid grid-cols-7 gap-2">
              {TIME_PERIODS.map((period, i) => (
                <div key={period.id} className="relative flex flex-col items-center text-center group">
                  {/* Dot */}
                  <div
                    className="w-4 h-4 rounded-full border-2 mb-4 relative z-10 transition-all duration-300 group-hover:scale-150"
                    style={{
                      background: period.color,
                      borderColor: period.color,
                      boxShadow: `0 0 12px ${period.color}66`,
                    }}
                  />

                  <p
                    className="font-mono text-[10px] font-bold tracking-wider mb-1"
                    style={{ color: period.color }}
                  >
                    {period.name.toUpperCase()}
                  </p>
                  <p className="font-mono text-[9px] text-white/30 leading-tight">
                    {period.yearRange}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cultural regions grid */}
        <div>
          <h3 className="font-clash text-2xl font-bold text-white text-center mb-12">
            22 Living Musical Cultures
          </h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {CULTURAL_REGIONS.map((region) => (
              <div
                key={region.id}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-200 group"
              >
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0 group-hover:scale-150 transition-transform"
                  style={{ background: region.color.replace(/[\d.]+\)$/, '0.9)') }}
                />
                <span className="font-mono text-[11px] text-white/70 group-hover:text-white transition-colors">
                  {region.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
