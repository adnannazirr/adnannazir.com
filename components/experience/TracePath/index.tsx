'use client'

import { useRef, useEffect } from 'react'
import { useTraceSubscription, useCapabilities } from '@/components/experience/ExperienceProvider'
import {
  buildSegmentTable,
  PLACEHOLDER_PATH_DESKTOP,
  PLACEHOLDER_PATH_MOBILE,
} from '@/lib/board/trace-geometry'
import { ACT_REGISTRY } from '@/lib/runtime/acts'
import { createTracePathTimeline } from './timeline'

/* One instance per page, period.
   V1: uses placeholder path from trace-geometry.ts.
   Week 2: authored path data from Figma replaces the placeholder.           */
export function TracePath() {
  const mainRef   = useRef<SVGPathElement>(null)
  const pulseRef  = useRef<SVGPathElement>(null)
  const { viewportClass } = useCapabilities()
  const subscribeToFrame = useTraceSubscription()

  const isDesktop = viewportClass === 'desktop'
  const pathD = isDesktop ? PLACEHOLDER_PATH_DESKTOP : PLACEHOLDER_PATH_MOBILE
  const acts  = isDesktop ? ACT_REGISTRY.desktop : ACT_REGISTRY.mobile
  const totalVh = acts[acts.length - 1].cumulativeEnd

  useEffect(() => {
    const path = mainRef.current
    if (!path) return

    /* Measure total length and build segment table */
    const segmentTable = buildSegmentTable(path, ACT_REGISTRY, viewportClass)
    const totalLength = segmentTable.totalLength

    /* Initialise: dasharray = full length, dashoffset = full length (hidden) */
    path.style.strokeDasharray  = `${totalLength}`
    path.style.strokeDashoffset = `${totalLength}`

    const update = createTracePathTimeline({
      pathRef:      mainRef,
      pulseRef,
      segmentTable,
    })

    const unsubscribe = subscribeToFrame(({ scalar }) => {
      update(scalar)
    })

    return unsubscribe
  }, [viewportClass, subscribeToFrame, totalVh])

  return (
    <>
      <path
        ref={mainRef}
        id="trace-path"
        d={pathD}
        fill="none"
        stroke="var(--color-trace)"
        strokeWidth="var(--trace-stroke)"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Pulse overlay — second dash pattern on duplicate path */}
      <path
        ref={pulseRef}
        d={pathD}
        fill="none"
        stroke="var(--signal-glow)"
        strokeWidth="calc(var(--trace-stroke) * 1.5)"
        strokeLinecap="round"
        strokeDasharray="6 9999"
        strokeDashoffset="0"
        opacity="0"
      />
    </>
  )
}
