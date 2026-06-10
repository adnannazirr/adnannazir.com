/* ==========================================================================
   Scroll Rules — lib/runtime/scroll-rules.ts
   Esc/skip handler and focus→pin navigation.
   Moves *scroll*, never timelines — all systems stay coherent.
   ========================================================================== */

import type { ActEntry } from '@/lib/runtime/acts'
import { getLenis } from '@/lib/runtime/lenis'

/* Skip to the end of the current act on Esc key */
export function handleEscSkip(
  currentActId: string,
  acts: ActEntry[],
  totalScrollHeight: number
): void {
  const lenis = getLenis()
  if (!lenis) return

  const currentAct = acts.find((a) => a.id === currentActId)
  if (!currentAct) return

  const total = acts[acts.length - 1].cumulativeEnd
  const targetVh = currentAct.cumulativeEnd
  const targetScrollY = (targetVh / total) * totalScrollHeight

  lenis.scrollTo(targetScrollY, { duration: 0.6, easing: (t: number) => t })
}

/* Scroll a focused element into its pinned act's active range */
export function scrollFocusedElementIntoPin(
  actId: string,
  acts: ActEntry[],
  totalScrollHeight: number
): void {
  const lenis = getLenis()
  if (!lenis) return

  const act = acts.find((a) => a.id === actId)
  if (!act || !act.pinned) return

  const total = acts[acts.length - 1].cumulativeEnd
  const midVh = (act.cumulativeStart + act.cumulativeEnd) / 2
  const targetScrollY = (midVh / total) * totalScrollHeight

  lenis.scrollTo(targetScrollY, { duration: 0.8, easing: (t: number) => t })
}

/* Scroll to a specific act by ID (used by PositionIndicator) */
export function scrollToAct(
  actId: string,
  acts: ActEntry[],
  totalScrollHeight: number
): void {
  const lenis = getLenis()
  if (!lenis) return

  const act = acts.find((a) => a.id === actId)
  if (!act) return

  const total = acts[acts.length - 1].cumulativeEnd
  const targetScrollY = (act.cumulativeStart / total) * totalScrollHeight

  lenis.scrollTo(targetScrollY, { duration: 1.2, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
}
