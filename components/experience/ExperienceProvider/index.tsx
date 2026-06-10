'use client'

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  startTransition,
  type ReactNode,
} from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { registerEases } from '@/lib/motion/eases'

/* Register before any component useEffect can fire — PinnedAct children
   call ScrollTrigger.create() and their effects run before this provider's. */
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}
import { createLenis, destroyLenis } from '@/lib/runtime/lenis'
import { detectCapabilities, type Capabilities } from '@/lib/runtime/capabilities'
import { subscribe, publish, getValue, type TraceFrame } from '@/lib/runtime/scalar'
import { ACT_REGISTRY, findActByScalar } from '@/lib/runtime/acts'

interface ExperienceContextValue {
  capabilities: Capabilities
  frame: TraceFrame
  subscribeToFrame: typeof subscribe
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null)

export function useTrace(): TraceFrame {
  const ctx = useContext(ExperienceContext)
  if (!ctx) throw new Error('useTrace must be used inside ExperienceProvider')
  return ctx.frame
}

export function useCapabilities(): Capabilities {
  const ctx = useContext(ExperienceContext)
  if (!ctx) throw new Error('useCapabilities must be used inside ExperienceProvider')
  return ctx.capabilities
}

export function useTraceSubscription(): typeof subscribe {
  const ctx = useContext(ExperienceContext)
  if (!ctx) throw new Error('useTraceSubscription must be used inside ExperienceProvider')
  return ctx.subscribeToFrame
}

export interface ExperienceProviderProps {
  children: ReactNode
}

export function ExperienceProvider({ children }: ExperienceProviderProps) {
  const capabilitiesRef = useRef<Capabilities | null>(null)
  const [capabilities, setCapabilities] = useState<Capabilities>({
    prefersReducedMotion: false,
    pointerType: 'mouse',
    viewportClass: 'desktop',
    gpuTier: 'unknown',
  })
  const [frame, setFrame] = useState<TraceFrame>(getValue)

  useEffect(() => {
    /* Detect capabilities on mount — startTransition avoids synchronous setState warning */
    const caps = detectCapabilities()
    capabilitiesRef.current = caps
    startTransition(() => setCapabilities(caps))

    if (caps.prefersReducedMotion) {
      /* RM: no ScrollTriggers, no Lenis — content stacks naturally */
      return
    }

    registerEases()
    createLenis()

    const acts = caps.viewportClass === 'desktop' ? ACT_REGISTRY.desktop : ACT_REGISTRY.mobile

    ScrollTrigger.create({
      start: 'top top',
      end: 'max',
      scrub: true,
      onUpdate: (self) => {
        const scalar   = self.progress
        const velocity = self.getVelocity() / 1000

        const t0 = process.env.NODE_ENV === 'development' ? performance.now() : 0
        const currentAct = findActByScalar(scalar, acts)
        publish({ scalar, velocity, act: currentAct.id })

        if (process.env.NODE_ENV === 'development') {
          const elapsed = performance.now() - t0
          if (elapsed > 8) {
            console.warn(`[trace] rAF frame took ${elapsed.toFixed(1)}ms — check subscribers`)
          }
        }
      },
    })

    let rafId = 0
    const unsubscribe = subscribe((f) => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => setFrame(f))
    })

    const rmQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleRm = () => startTransition(() => setCapabilities(detectCapabilities()))
    rmQuery.addEventListener('change', handleRm)

    return () => {
      cancelAnimationFrame(rafId)
      unsubscribe()
      ScrollTrigger.getAll().forEach((t) => t.kill())
      destroyLenis()
      rmQuery.removeEventListener('change', handleRm)
    }
  }, [])

  return (
    <ExperienceContext.Provider value={{ capabilities, frame, subscribeToFrame: subscribe }}>
      {children}
    </ExperienceContext.Provider>
  )
}
