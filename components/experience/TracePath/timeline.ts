/* ==========================================================================
   TracePath Timeline — components/experience/TracePath/timeline.ts
   Pure factory: (refs, config) => gsap.core.Timeline
   Drives stroke-dashoffset from the scalar via the segment table.
   V1: wired to placeholder path; authored geometry replaces in Week 2.
   ========================================================================== */

import { gsap } from 'gsap'
import type { SegmentTable } from '@/lib/board/trace-geometry'
import { scalarToDashOffset } from '@/lib/board/trace-geometry'

export interface TracePathTimelineConfig {
  pathRef: React.RefObject<SVGPathElement | null>
  pulseRef: React.RefObject<SVGPathElement | null>
  segmentTable: SegmentTable
}

export function createTracePathTimeline(config: TracePathTimelineConfig): (scalar: number) => void {
  const { pathRef, segmentTable } = config

  function update(scalar: number) {
    const path = pathRef.current
    if (!path) return
    const offset = scalarToDashOffset(scalar, segmentTable)
    gsap.set(path, { strokeDashoffset: offset })
  }

  return update
}
