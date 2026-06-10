/* ==========================================================================
   Trace Geometry — lib/board/trace-geometry.ts
   Builds the segment table that maps scalar (0–1) → stroke-dashoffset.
   On mount: measures getTotalLength(), maps scroll-map vh ranges → arc-length.
   Cached per viewport class — one build per session.
   V1: placeholder path; replace with authored path data from Figma in Week 2.
   ========================================================================== */

import type { ViewportClass } from '@/lib/board/renderer-types'
import type { ActRegistry } from '@/lib/runtime/acts'

export interface Segment {
  scalarStart: number
  scalarEnd: number
  lengthStart: number
  lengthEnd: number
}

export interface SegmentTable {
  totalLength: number
  segments: Segment[]
  viewportClass: ViewportClass
}

/* Placeholder path data — replace with Figma exports in Week 2 */
export const PLACEHOLDER_PATH_DESKTOP =
  'M 100 800 L 100 100 L 200 100 L 200 200 L 400 200 L 400 300 L 600 300 L 600 400 L 800 400 L 800 500 L 1000 500 L 1000 600 L 1200 600 L 1200 700 L 1340 700'

export const PLACEHOLDER_PATH_MOBILE =
  'M 50 700 L 50 100 L 150 100 L 150 200 L 250 200 L 250 400 L 340 400 L 340 600 L 195 700'

const cache = new Map<ViewportClass, SegmentTable>()

export function buildSegmentTable(
  pathElement: SVGPathElement,
  acts: ActRegistry,
  viewportClass: ViewportClass
): SegmentTable {
  const cached = cache.get(viewportClass)
  if (cached) return cached

  const totalLength = pathElement.getTotalLength()
  const map = viewportClass === 'desktop' ? acts.desktop : acts.mobile
  const totalVh = map[map.length - 1].cumulativeEnd

  const segments: Segment[] = map.map((act) => ({
    scalarStart: act.cumulativeStart / totalVh,
    scalarEnd:   act.cumulativeEnd   / totalVh,
    lengthStart: (act.cumulativeStart / totalVh) * totalLength,
    lengthEnd:   (act.cumulativeEnd   / totalVh) * totalLength,
  }))

  const table: SegmentTable = { totalLength, segments, viewportClass }
  cache.set(viewportClass, table)
  return table
}

export function scalarToDashOffset(scalar: number, table: SegmentTable): number {
  const clampedScalar = Math.max(0, Math.min(1, scalar))

  for (const seg of table.segments) {
    if (clampedScalar >= seg.scalarStart && clampedScalar <= seg.scalarEnd) {
      const localProgress =
        seg.scalarEnd === seg.scalarStart
          ? 1
          : (clampedScalar - seg.scalarStart) / (seg.scalarEnd - seg.scalarStart)
      const drawnLength = seg.lengthStart + localProgress * (seg.lengthEnd - seg.lengthStart)
      return table.totalLength - drawnLength
    }
  }

  return scalar >= 1 ? 0 : table.totalLength
}

export function clearSegmentTableCache(): void {
  cache.clear()
}
