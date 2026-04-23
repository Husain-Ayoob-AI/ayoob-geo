import type { gsap as GsapType } from 'gsap'

type Gsap = typeof GsapType

/**
 * Stagger-animate characters in a text element.
 * Characters are split by wrapping each in a span.
 */
export function animateTextStagger(
  gsap: Gsap,
  selector: string,
  options: { delay?: number; duration?: number; from?: 'start' | 'center' | 'end' } = {}
) {
  const { delay = 0, duration = 0.06, from = 'start' } = options
  const el = document.querySelector(selector)
  if (!el) return

  const text = el.textContent ?? ''
  el.innerHTML = text
    .split('')
    .map((ch) => `<span class="char" style="display:inline-block">${ch === ' ' ? '&nbsp;' : ch}</span>`)
    .join('')

  gsap.from(`${selector} .char`, {
    opacity: 0,
    y: 40,
    duration,
    stagger: { each: 0.04, from },
    delay,
    ease: 'power3.out',
  })
}

/** Fade-in animation for a section entering the viewport */
export function fadeInUp(gsap: Gsap, targets: string | Element | Element[], delay = 0) {
  gsap.from(targets, {
    opacity: 0,
    y: 60,
    duration: 0.8,
    delay,
    ease: 'power3.out',
    stagger: 0.1,
  })
}

/** Time-warp screen flash — used when era changes via spin */
export function timeWarpFlash(gsap: Gsap, onComplete?: () => void) {
  const overlay = document.getElementById('time-warp-overlay')
  if (!overlay) {
    onComplete?.()
    return
  }

  gsap
    .timeline({ onComplete })
    .to(overlay, { opacity: 0.8, duration: 0.3, ease: 'power2.in' })
    .to(overlay, { opacity: 0, duration: 0.8, ease: 'power2.out' })
}

/** Pulse glow on active region label */
export function pulseRegionLabel(gsap: Gsap, selector: string) {
  gsap.fromTo(
    selector,
    { opacity: 0, scale: 0.9 },
    { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }
  )
}
