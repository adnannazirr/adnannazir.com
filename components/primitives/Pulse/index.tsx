'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'

export interface PulseProps {
  rate?: number
  size?: number
  className?: string
}

export function Pulse({ rate = 1, size = 8, className = '' }: PulseProps) {
  const dotRef = useRef<HTMLSpanElement>(null)
  const glowRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const glow = glowRef.current
    if (!dot || !glow) return

    const ctx = gsap.context(() => {
      const duration = 0.45 / Math.max(0.5, Math.min(2.5, rate))

      gsap.to(glow, {
        scale: 2.5,
        opacity: 0,
        duration,
        repeat: -1,
        ease: 'power2.out',
      })

      gsap.to(dot, {
        scale: 1.15,
        duration: duration * 0.4,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut',
      })
    })

    return () => ctx.revert()
  }, [rate])

  return (
    <span
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <span
        ref={glowRef}
        className="absolute inset-0 rounded-full"
        style={{ backgroundColor: 'var(--signal-glow)' }}
      />
      <span
        ref={dotRef}
        className="relative rounded-full"
        style={{
          width: size,
          height: size,
          backgroundColor: 'var(--signal)',
        }}
      />
    </span>
  )
}
