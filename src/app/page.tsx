import Hero from '@/components/landing/Hero'
import ConceptSection from '@/components/landing/ConceptSection'
import CTASection from '@/components/landing/CTASection'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-void">
      <Hero />
      <ConceptSection />
      <CTASection />

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-white/30 tracking-widest">
            TERRASONICS v2 — AYOOB GEO
          </p>
          <p className="font-mono text-[11px] text-white/20 tracking-wider">
            22 CULTURES · 7 ERAS · ∞ POSSIBILITIES
          </p>
        </div>
      </footer>
    </div>
  )
}
