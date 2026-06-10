/* ==========================================================================
   Capabilities — lib/runtime/capabilities.ts
   Capability profile: RM preference, pointer type, viewport class.
   GPU tier field reserved for V2; stubbed here (never undefined).
   Built once on ExperienceProvider mount; treated as immutable after.
   ========================================================================== */

export type PointerType  = 'mouse' | 'touch' | 'pen'
export type ViewportClass = 'mobile' | 'desktop'
export type GpuTier       = 'unknown' | 'low' | 'mid' | 'high'

export interface Capabilities {
  prefersReducedMotion: boolean
  pointerType:          PointerType
  viewportClass:        ViewportClass
  gpuTier:              GpuTier  /* V2: populated by canvas probe + deviceMemory heuristic */
}

export function detectCapabilities(): Capabilities {
  if (typeof window === 'undefined') {
    return {
      prefersReducedMotion: false,
      pointerType: 'mouse',
      viewportClass: 'desktop',
      gpuTier: 'unknown',
    }
  }

  const prefersReducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const pointerFine   = window.matchMedia('(pointer: fine)').matches
  const pointerCoarse = window.matchMedia('(pointer: coarse)').matches
  const pointerType: PointerType =
    pointerFine   ? 'mouse'
    : pointerCoarse ? 'touch'
    : 'mouse'

  const viewportClass: ViewportClass = window.innerWidth >= 768 ? 'desktop' : 'mobile'

  /* V2: GPU tier will use deviceMemory, canvas probe, UA class.
     Stubbed as 'unknown' — SvgBoardRenderer is always the safe fallback. */
  const gpuTier: GpuTier = 'unknown'

  return { prefersReducedMotion, pointerType, viewportClass, gpuTier }
}
