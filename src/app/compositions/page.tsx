import Link from 'next/link'
import GlassCard from '@/components/ui/GlassCard'

export default function CompositionsPage() {
  return (
    <div className="min-h-screen bg-void pt-24 px-6 pb-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <p className="font-mono text-[11px] tracking-[0.4em] text-earth-contemporary mb-3 uppercase">
            Gallery
          </p>
          <h1 className="font-clash text-4xl md:text-5xl font-bold text-white">
            Saved Compositions
          </h1>
          <p className="text-white/50 mt-3 text-sm">
            Journeys through space and time. Each recording captures a unique route
            through cultures and eras.
          </p>
        </div>

        {/* Empty state */}
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center mb-6">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1" strokeLinecap="round" className="text-white/30">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v8M8 12h8" />
            </svg>
          </div>
          <h3 className="font-clash text-xl font-bold text-white mb-3">No compositions yet</h3>
          <p className="text-white/40 text-sm max-w-sm mb-8 leading-relaxed">
            Play the Earth and your journeys will be saved here. Each composition
            records the regions you visited and the eras you travelled through.
          </p>
          <Link
            href="/play"
            className="px-6 py-3 rounded-xl font-mono text-xs tracking-[0.2em] uppercase text-black bg-earth-contemporary hover:bg-white transition-all duration-300"
          >
            Start Playing
          </Link>
        </div>

        {/* Feature preview cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-8 opacity-40">
          {[
            { title: 'Route on Globe', icon: '🌍', desc: 'See your path visualized as an arc on the Earth' },
            { title: 'Cultures Heard', icon: '🎵', desc: 'A map of every culture whose music you touched' },
            { title: 'Eras Visited', icon: '⏳', desc: 'The historical periods you journeyed through' },
          ].map(({ title, icon, desc }) => (
            <GlassCard key={title} padding="lg">
              <div className="text-center">
                <span className="text-3xl mb-4 block">{icon}</span>
                <h4 className="font-clash text-lg font-bold text-white mb-2">{title}</h4>
                <p className="text-white/50 text-sm">{desc}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  )
}
