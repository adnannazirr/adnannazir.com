/* ==========================================================================
   Act Registry — lib/runtime/acts.ts
   Single encoding of the scroll map: desktop and mobile vh ranges as data.
   Everything that depends on pacing reads from here — nothing hardcodes vh.
   Pacing change in week 6 = editing this file and redeploying.

   Cumulative vh values are measured from the top of the pinned-scroll area
   (i.e. after the time-based Boot sequence completes).
   ========================================================================== */

export interface ActEntry {
  id:             string
  label:          string
  pinned:         boolean
  /** Vh from the start of the scroll journey to where this act begins */
  cumulativeStart: number
  /** Vh from the start of the scroll journey to where this act ends */
  cumulativeEnd:   number
  /** Acts with sub-sections (era pins) */
  subActs?:        ActEntry[]
}

export interface ActRegistry {
  desktop: ActEntry[]
  mobile:  ActEntry[]
}

/* -------------------------------------------------------------------------
   Desktop scroll map
   Total journey: 1640vh
   Pacing review happens at end of Week 1 D4 — adjust these values there.
   ------------------------------------------------------------------------- */
const DESKTOP: ActEntry[] = [
  {
    id: 'act-1',
    label: 'The Peel',
    pinned: true,
    cumulativeStart: 0,
    cumulativeEnd: 250,
  },
  {
    id: 'beat-a',
    label: 'Beat A — Illuminate',
    pinned: false,
    cumulativeStart: 250,
    cumulativeEnd: 320,
  },
  {
    id: 'act-2-pin-1',
    label: 'Pin I — Foundation (2015–2017)',
    pinned: true,
    cumulativeStart: 320,
    cumulativeEnd: 520,
  },
  {
    id: 'beat-b',
    label: 'Beat B — Illuminate',
    pinned: false,
    cumulativeStart: 520,
    cumulativeEnd: 590,
  },
  {
    id: 'act-2-pin-2',
    label: 'Pin II — The Decade + Dark Event',
    pinned: true,
    cumulativeStart: 590,
    cumulativeEnd: 890,
  },
  {
    id: 'act-2-pin-3',
    label: 'Pin III — Wix Studio / Present',
    pinned: true,
    cumulativeStart: 890,
    cumulativeEnd: 1090,
  },
  {
    id: 'act-3',
    label: 'The Junction',
    pinned: true,
    cumulativeStart: 1090,
    cumulativeEnd: 1340,
  },
  {
    id: 'act-4',
    label: 'The Traces',
    pinned: false,
    cumulativeStart: 1340,
    cumulativeEnd: 1540,
  },
  {
    id: 'act-5',
    label: 'Terminal',
    pinned: false,
    cumulativeStart: 1540,
    cumulativeEnd: 1640,
  },
]

/* -------------------------------------------------------------------------
   Mobile scroll map (~65% of desktop pin lengths; same structure)
   ------------------------------------------------------------------------- */
const MOBILE: ActEntry[] = [
  {
    id: 'act-1',
    label: 'The Peel',
    pinned: true,
    cumulativeStart: 0,
    cumulativeEnd: 180,
  },
  {
    id: 'beat-a',
    label: 'Beat A — Illuminate',
    pinned: false,
    cumulativeStart: 180,
    cumulativeEnd: 230,
  },
  {
    id: 'act-2-pin-1',
    label: 'Pin I — Foundation',
    pinned: true,
    cumulativeStart: 230,
    cumulativeEnd: 380,
  },
  {
    id: 'beat-b',
    label: 'Beat B — Illuminate',
    pinned: false,
    cumulativeStart: 380,
    cumulativeEnd: 420,
  },
  {
    id: 'act-2-pin-2',
    label: 'Pin II — The Decade + Dark Event',
    pinned: true,
    cumulativeStart: 420,
    cumulativeEnd: 650,
  },
  {
    id: 'act-2-pin-3',
    label: 'Pin III — Wix Studio / Present',
    pinned: true,
    cumulativeStart: 650,
    cumulativeEnd: 800,
  },
  {
    id: 'act-3',
    label: 'The Junction',
    pinned: true,
    cumulativeStart: 800,
    cumulativeEnd: 1000,
  },
  {
    id: 'act-4',
    label: 'The Traces',
    pinned: false,
    cumulativeStart: 1000,
    cumulativeEnd: 1200,
  },
  {
    id: 'act-5',
    label: 'Terminal',
    pinned: false,
    cumulativeStart: 1200,
    cumulativeEnd: 1300,
  },
]

export const ACT_REGISTRY: ActRegistry = {
  desktop: DESKTOP,
  mobile:  MOBILE,
}

export function findActByScalar(scalar: number, acts: ActEntry[]): ActEntry {
  const total = acts[acts.length - 1].cumulativeEnd
  const current = scalar * total

  return (
    acts.find((a) => current >= a.cumulativeStart && current < a.cumulativeEnd) ??
    acts[acts.length - 1]
  )
}

export function normaliseLocalScalar(scalar: number, act: ActEntry, acts: ActEntry[]): number {
  const total = acts[acts.length - 1].cumulativeEnd
  const current = scalar * total
  const range = act.cumulativeEnd - act.cumulativeStart
  if (range === 0) return 0
  return Math.max(0, Math.min(1, (current - act.cumulativeStart) / range))
}

export function actToScrollPosition(actId: string, acts: ActEntry[]): number {
  const act = acts.find((a) => a.id === actId)
  if (!act) return 0
  const total = acts[acts.length - 1].cumulativeEnd
  return (act.cumulativeStart / total) * document.body.scrollHeight
}
