import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.08)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <p className="font-mono text-[11px] tracking-[0.4em] text-earth-contemporary mb-4 uppercase">
          Ready?
        </p>
        <h2 className="font-clash text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
          The Earth is your
          <br />
          <span className="text-earth-contemporary">instrument</span>
        </h2>
        <p className="text-white/60 text-lg mb-10 leading-relaxed">
          No music theory required. Just curiosity. Spin the globe, drag the time dial,
          and listen as 65,000 years of human music unfolds under your fingertips.
        </p>

        <Link
          href="/play"
          className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl font-clash text-lg font-bold text-black bg-earth-contemporary hover:bg-white transition-all duration-300 shadow-[0_0_40px_rgba(0,240,255,0.5)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)]"
        >
          Play the Earth
          <span className="text-xl">→</span>
        </Link>
      </div>
    </section>
  )
}
