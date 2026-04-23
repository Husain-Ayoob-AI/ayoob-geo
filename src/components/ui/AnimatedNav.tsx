'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { clsx } from 'clsx'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/play', label: 'Play' },
  { href: '/compositions', label: 'Compositions' },
  { href: '/about', label: 'About' },
]

export default function AnimatedNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4">
      {/* Logo */}
      <Link href="/" className="group flex items-center gap-2">
        <span className="w-7 h-7 rounded-full border border-earth-contemporary/60 flex items-center justify-center group-hover:border-earth-contemporary transition-colors duration-300">
          <span className="w-2 h-2 rounded-full bg-earth-contemporary group-hover:shadow-[0_0_8px_#00F0FF] transition-all duration-300" />
        </span>
        <span className="font-clash text-white font-bold tracking-wider text-sm">TERRASONICS</span>
        <span className="font-mono text-[9px] text-white/30 tracking-widest">v2</span>
      </Link>

      {/* Nav links */}
      <ul className="flex items-center gap-1">
        {NAV_LINKS.map((link) => {
          const isActive = pathname === link.href
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                className={clsx(
                  'px-4 py-2 rounded-lg font-mono text-xs tracking-wider transition-all duration-200',
                  isActive
                    ? 'bg-white/10 text-white border border-white/20'
                    : 'text-white/50 hover:text-white/80 hover:bg-white/5'
                )}
              >
                {link.label.toUpperCase()}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
