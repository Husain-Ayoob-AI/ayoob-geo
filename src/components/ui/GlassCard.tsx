import { type ReactNode } from 'react'
import { clsx } from 'clsx'

interface GlassCardProps {
  children: ReactNode
  className?: string
  glow?: string // CSS color for glow effect
  padding?: 'sm' | 'md' | 'lg'
}

const paddingClasses = {
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
}

export default function GlassCard({
  children,
  className,
  glow,
  padding = 'md',
}: GlassCardProps) {
  return (
    <div
      className={clsx(
        'rounded-xl backdrop-blur-md bg-black/40 border border-white/10 transition-all duration-300',
        paddingClasses[padding],
        className
      )}
      style={
        glow
          ? {
              boxShadow: `0 0 20px ${glow}22, inset 0 0 20px ${glow}08`,
              borderColor: `${glow}33`,
            }
          : undefined
      }
    >
      {children}
    </div>
  )
}
