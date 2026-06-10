'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { useTraceSubscription, useCapabilities } from '@/components/experience/ExperienceProvider'
import { ACT_REGISTRY, findActByScalar } from '@/lib/runtime/acts'
import { scrollToAct } from '@/lib/runtime/scroll-rules'
import { VisuallyHidden } from '@/components/primitives/VisuallyHidden'

/* Homepage act map at right edge — clickable scrub-routing.
   Week 1: skeleton implementation — reads act registry, renders dots.
   Visual polish in Week 4+.                                                  */
export function PositionIndicator() {
  const indicatorRef   = useRef<HTMLDivElement>(null)
  const activeIdRef    = useRef<string>('')
  const dotRefs        = useRef<Map<string, HTMLButtonElement>>(new Map())
  const { viewportClass, prefersReducedMotion } = useCapabilities()
  const subscribeToFrame = useTraceSubscription()

  const acts = viewportClass === 'desktop' ? ACT_REGISTRY.desktop : ACT_REGISTRY.mobile

  useEffect(() => {
    if (prefersReducedMotion) return

    const unsubscribe = subscribeToFrame(({ scalar }) => {
      const act = findActByScalar(scalar, acts)
      if (act.id === activeIdRef.current) return

      /* Deactivate previous */
      const prevDot = dotRefs.current.get(activeIdRef.current)
      if (prevDot) gsap.to(prevDot, { scale: 1, backgroundColor: 'var(--neutral-600)', duration: 0.2 })

      /* Activate current */
      activeIdRef.current = act.id
      const nextDot = dotRefs.current.get(act.id)
      if (nextDot) gsap.to(nextDot, { scale: 1.4, backgroundColor: 'var(--signal)', duration: 0.2 })
    })

    return unsubscribe
  }, [acts, subscribeToFrame, prefersReducedMotion])

  const handleDotClick = (actId: string) => {
    scrollToAct(actId, acts, document.body.scrollHeight)
  }

  return (
    <nav
      ref={indicatorRef}
      aria-label="Section navigation"
      style={{
        position: 'fixed',
        right: 'var(--space-6)',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 'var(--z-chrome)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-3)',
      }}
    >
      {acts.map((act) => (
        <button
          key={act.id}
          ref={(el) => { if (el) dotRefs.current.set(act.id, el) }}
          onClick={() => handleDotClick(act.id)}
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            border: 'none',
            cursor: 'pointer',
            backgroundColor: 'var(--neutral-600)',
            padding: 0,
          }}
        >
          <VisuallyHidden>{act.label}</VisuallyHidden>
        </button>
      ))}
    </nav>
  )
}
