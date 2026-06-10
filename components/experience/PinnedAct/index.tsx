'use client'

import {
  useRef,
  useEffect,
  useCallback,
  type ReactNode,
  type HTMLAttributes,
} from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useCapabilities } from '@/components/experience/ExperienceProvider'
import { handleEscSkip } from '@/lib/runtime/scroll-rules'
import { ACT_REGISTRY } from '@/lib/runtime/acts'

export interface PinnedActProps extends HTMLAttributes<HTMLElement> {
  id: string
  label: string
  /** Height of the pinned spacer in vh (from act registry) */
  pinLengthVh: number
  children: ReactNode
  /** Error boundary callback — wired in Week 3 when error boundaries are added */
  onIslandError?: (error: Error) => void
}


export function PinnedAct({
  id,
  label,
  pinLengthVh,
  children,
  className = '',
  onIslandError: _onIslandError = undefined,
  ...rest
}: PinnedActProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { prefersReducedMotion, viewportClass } = useCapabilities()

  const handleEsc = useCallback(
    (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const acts = viewportClass === 'desktop' ? ACT_REGISTRY.desktop : ACT_REGISTRY.mobile
      handleEscSkip(id, acts, document.body.scrollHeight)
    },
    [id, viewportClass]
  )

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        pin: true,
        start: 'top top',
        end: `+=${pinLengthVh}vh`,
        scrub: true,
        id: `pin-${id}`,
        onEnter: () => {
          section.style.willChange = 'transform'
          section.dispatchEvent(new CustomEvent('actEnter', { bubbles: true, detail: { id } }))
        },
        onLeave: () => {
          section.style.willChange = ''
          section.dispatchEvent(new CustomEvent('actLeave', { bubbles: true, detail: { id } }))
        },
        onEnterBack: () => {
          section.style.willChange = 'transform'
        },
        onLeaveBack: () => {
          section.style.willChange = ''
        },
      })
    }, section)

    /* Esc skip handler while pinned */
    window.addEventListener('keydown', handleEsc)

    /* Focus into pinned section → scroll to its active range */
    const handleFocusIn = (e: FocusEvent) => {
      if (section.contains(e.target as Node)) {
        const acts = viewportClass === 'desktop' ? ACT_REGISTRY.desktop : ACT_REGISTRY.mobile
        const act = acts.find((a) => a.id === id)
        if (act) {
          const total = acts[acts.length - 1].cumulativeEnd
          const mid = (act.cumulativeStart + act.cumulativeEnd) / 2
          const target = (mid / total) * document.body.scrollHeight
          import('@/lib/runtime/lenis').then(({ getLenis }) => {
            getLenis()?.scrollTo(target, { duration: 0.8 })
          })
        }
      }
    }
    section.addEventListener('focusin', handleFocusIn)

    return () => {
      ctx.revert()
      window.removeEventListener('keydown', handleEsc)
      section.removeEventListener('focusin', handleFocusIn)
      section.style.willChange = ''
    }
  }, [id, pinLengthVh, prefersReducedMotion, viewportClass, handleEsc])

  return (
    <section
      ref={sectionRef}
      id={id}
      data-act={id}
      aria-label={label}
      className={`relative min-h-screen w-full ${className}`}
      style={prefersReducedMotion ? {} : { minHeight: '100vh' }}
      {...rest}
    >
      {children}
    </section>
  )
}
