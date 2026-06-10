/* ==========================================================================
   Lenis Integration — lib/runtime/lenis.ts
   Creates the one Lenis instance; wires it to GSAP's single rAF loop.
   Nothing else may call requestAnimationFrame or lenis.raf.
   ========================================================================== */

import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let instance: Lenis | null = null

export function createLenis(): Lenis {
  if (instance) return instance

  instance = new Lenis({
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
    infinite: false,
  })

  /* The one rAF loop — GSAP ticker drives Lenis; Lenis updates ScrollTrigger */
  gsap.ticker.add((time: number) => {
    instance?.raf(time * 1000)
  })

  /* Disable GSAP's lag smoothing so Lenis handles its own smoothing */
  gsap.ticker.lagSmoothing(0)

  /* Lenis drives ScrollTrigger updates (replacing scrollerProxy) */
  instance.on('scroll', () => ScrollTrigger.update())

  return instance
}

export function getLenis(): Lenis | null {
  return instance
}

export function destroyLenis(): void {
  if (!instance) return
  instance.destroy()
  instance = null
}
