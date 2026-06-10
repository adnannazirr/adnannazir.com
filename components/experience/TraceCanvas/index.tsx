'use client'

import { useRef, useEffect, type ReactNode } from 'react'
import { useCapabilities } from '@/components/experience/ExperienceProvider'
import {
  PLACEHOLDER_PATH_DESKTOP,
  PLACEHOLDER_PATH_MOBILE,
} from '@/lib/board/trace-geometry'

export interface TraceCanvasProps {
  children?: ReactNode
}

/* Fixed full-viewport SVG board — Z2 layer, aria-hidden.
   V1: placeholder coordinate system; authored paths replace in Week 2.
   preserveAspectRatio keeps the internal coordinate space stable.        */
export function TraceCanvas({ children }: TraceCanvasProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const { viewportClass } = useCapabilities()

  const isDesktop = viewportClass === 'desktop'
  const viewBox = isDesktop ? '0 0 1440 900' : '0 0 390 844'
  const path = isDesktop ? PLACEHOLDER_PATH_DESKTOP : PLACEHOLDER_PATH_MOBILE

  useEffect(() => {
    /* Placeholder: no animation yet. TracePath wires the dash-offset in Week 1 D5. */
  }, [isDesktop])

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 'var(--z-board)',
        pointerEvents: 'none',
      }}
    >
      {/* Board component groups mount here (Week 2) */}

      {/* Placeholder trace path */}
      <path
        id="trace-path-main"
        d={path}
        fill="none"
        stroke="var(--color-source-line)"
        strokeWidth="var(--board-stroke)"
        strokeDasharray="4 8"
        opacity="0.3"
      />

      {children}
    </svg>
  )
}
