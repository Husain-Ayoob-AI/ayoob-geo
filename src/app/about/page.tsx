import Link from 'next/link'
import GlassCard from '@/components/ui/GlassCard'
import { CULTURAL_REGIONS } from '@/lib/culturalData'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-void pt-24 px-6 pb-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="font-mono text-[11px] tracking-[0.4em] text-earth-contemporary mb-3 uppercase">
            About
          </p>
          <h1 className="font-clash text-5xl md:text-6xl font-bold text-white mb-6">
            TERRASONICS v2
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
            A living atlas of human music. Every culture on Earth has developed
            a unique sonic language — shaped by geography, history, and the instruments
            available to them. TERRASONICS lets you hear all of it.
          </p>
        </div>

        {/* How it maps */}
        <div className="space-y-6 mb-16">
          <h2 className="font-clash text-2xl font-bold text-white">How the Mapping Works</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                title: 'Geographic Detection',
                body: 'The globe tracks your camera position continuously. As you hover over a region, the engine calculates your proximity to all 22 cultural zones using geodesic distance, weighted to create smooth blends at boundaries.',
              },
              {
                title: 'Scale Systems',
                body: 'Each culture uses historically accurate scale systems — from Arabic quarter-tone maqams requiring microtonal detuning, to Javanese slendro\'s non-12-TET intervals, to Carnatic ragas with their specific ornamental phrases.',
              },
              {
                title: 'Instrument Synthesis',
                body: 'Real instruments are synthesized using Tone.js. Plucked strings use PluckSynth with appropriate resonance. Metallophones use MetalSynth with specific harmonicity ratios. Drones use AMSynth with long sustain.',
              },
              {
                title: 'Era Adaptation',
                body: 'Each era affects instrumentation, reverb (cave→studio clarity), tempo, and harmonic complexity. Ancient periods use single instruments with long cave reverb; Contemporary blends in electronic elements.',
              },
            ].map(({ title, body }) => (
              <GlassCard key={title} padding="md">
                <h3 className="font-clash text-base font-bold text-white mb-2">{title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{body}</p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Cultural acknowledgment */}
        <div className="mb-16">
          <h2 className="font-clash text-2xl font-bold text-white mb-6">
            Cultural Acknowledgment
          </h2>
          <GlassCard padding="lg">
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              TERRASONICS is an educational and artistic project. The musical mappings
              are intentionally simplified representations to allow real-time synthesis —
              they do not capture the full depth, complexity, or spiritual significance
              of any living musical tradition.
            </p>
            <p className="text-white/60 text-sm leading-relaxed">
              We encourage users to explore the real music of every culture heard in this
              app. The 22 regions below each represent vast, evolving, living traditions
              with their own internal diversity. This project is a doorway, not a destination.
            </p>
          </GlassCard>
        </div>

        {/* Region list */}
        <div className="mb-16">
          <h2 className="font-clash text-2xl font-bold text-white mb-6">
            The 22 Cultural Regions
          </h2>
          <div className="grid md:grid-cols-2 gap-3">
            {CULTURAL_REGIONS.map((region) => (
              <div
                key={region.id}
                className="flex items-start gap-3 p-3 rounded-lg border border-white/8 bg-white/3 hover:bg-white/6 transition-colors"
              >
                <span
                  className="w-3 h-3 rounded-full flex-shrink-0 mt-0.5"
                  style={{ background: region.color.replace(/[\d.]+\)$/, '0.9)') }}
                />
                <div>
                  <p className="text-white text-sm font-medium">{region.name}</p>
                  <p className="text-white/40 text-xs font-mono">
                    {region.instruments.slice(0, 4).join(' · ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech stack */}
        <div className="mb-16">
          <h2 className="font-clash text-2xl font-bold text-white mb-6">Built With</h2>
          <div className="flex flex-wrap gap-3">
            {[
              'Next.js 15', 'React 19', 'TypeScript', 'react-globe.gl', 'Tone.js',
              'GSAP', 'Tailwind CSS', 'Firebase', 'Vitest',
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-full border border-white/15 bg-white/5 font-mono text-xs text-white/60"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/play"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-mono text-sm tracking-[0.2em] uppercase text-black bg-earth-contemporary hover:bg-white transition-all duration-300"
          >
            Play the Earth →
          </Link>
        </div>
      </div>
    </div>
  )
}
