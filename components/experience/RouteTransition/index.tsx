'use client'

import { useRef, useEffect, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { DUR_S } from '@/lib/motion/durations'

export interface RouteTransitionProps {
  children: ReactNode
}

/* MVP: 400ms trace-continuity fade.
   V2: upgrades to directional TL-ROUTE in place without route changes.     */
export function RouteTransition({ children }: RouteTransitionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) return

    const ctx = gsap.context(() => {
      /* Set opacity imperatively so server HTML is never invisible */
      gsap.set(wrapper, { opacity: 0 })
      gsap.to(wrapper, { opacity: 1, duration: DUR_S.route, ease: 'power2.out' })
    }, wrapper)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={wrapperRef}>
      {children}
    </div>
  )
}
