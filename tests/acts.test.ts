/* ==========================================================================
   Act Registry unit tests — tests/acts.test.ts
   Tests: scroll map encoding, scalar→act mapping, normalisation math.
   ========================================================================== */

import { describe, it, expect } from 'vitest'
import {
  ACT_REGISTRY,
  findActByScalar,
  normaliseLocalScalar,
} from '@/lib/runtime/acts'

describe('act registry — structure', () => {
  it('desktop acts are ordered by cumulativeStart', () => {
    const acts = ACT_REGISTRY.desktop
    for (let i = 1; i < acts.length; i++) {
      expect(acts[i].cumulativeStart).toBeGreaterThanOrEqual(acts[i - 1].cumulativeEnd)
    }
  })

  it('mobile acts are ordered by cumulativeStart', () => {
    const acts = ACT_REGISTRY.mobile
    for (let i = 1; i < acts.length; i++) {
      expect(acts[i].cumulativeStart).toBeGreaterThanOrEqual(acts[i - 1].cumulativeEnd)
    }
  })

  it('every act has a non-zero range', () => {
    const all = [...ACT_REGISTRY.desktop, ...ACT_REGISTRY.mobile]
    all.forEach((act) => {
      expect(act.cumulativeEnd).toBeGreaterThan(act.cumulativeStart)
    })
  })

  it('dark event pin (act-2-pin-2) is longer than other pins on desktop', () => {
    const acts = ACT_REGISTRY.desktop
    const pin2 = acts.find((a) => a.id === 'act-2-pin-2')!
    const pin1 = acts.find((a) => a.id === 'act-2-pin-1')!
    const pin3 = acts.find((a) => a.id === 'act-2-pin-3')!

    const pin2Length = pin2.cumulativeEnd - pin2.cumulativeStart
    const pin1Length = pin1.cumulativeEnd - pin1.cumulativeStart
    const pin3Length = pin3.cumulativeEnd - pin3.cumulativeStart

    expect(pin2Length).toBeGreaterThan(pin1Length)
    expect(pin2Length).toBeGreaterThan(pin3Length)
  })
})

describe('findActByScalar', () => {
  const acts = ACT_REGISTRY.desktop

  it('scalar 0 returns the first act', () => {
    const act = findActByScalar(0, acts)
    expect(act.id).toBe(acts[0].id)
  })

  it('scalar 1 returns the last act', () => {
    const act = findActByScalar(1, acts)
    expect(act.id).toBe(acts[acts.length - 1].id)
  })

  it('mid-journey scalar falls inside the correct act', () => {
    const total = acts[acts.length - 1].cumulativeEnd

    acts.forEach((expected) => {
      const midVh = (expected.cumulativeStart + expected.cumulativeEnd) / 2
      const midScalar = midVh / total
      const found = findActByScalar(midScalar, acts)
      expect(found.id).toBe(expected.id)
    })
  })
})

describe('normaliseLocalScalar', () => {
  const acts = ACT_REGISTRY.desktop
  const total = acts[acts.length - 1].cumulativeEnd

  it('returns 0 at the start of the act', () => {
    const act = acts.find((a) => a.id === 'act-2-pin-1')!
    const scalar = act.cumulativeStart / total
    expect(normaliseLocalScalar(scalar, act, acts)).toBeCloseTo(0, 5)
  })

  it('returns 1 at the end of the act', () => {
    const act = acts.find((a) => a.id === 'act-2-pin-1')!
    const scalar = act.cumulativeEnd / total
    expect(normaliseLocalScalar(scalar, act, acts)).toBeCloseTo(1, 5)
  })

  it('returns 0.5 at the midpoint', () => {
    const act = acts.find((a) => a.id === 'act-3')!
    const midVh = (act.cumulativeStart + act.cumulativeEnd) / 2
    const scalar = midVh / total
    expect(normaliseLocalScalar(scalar, act, acts)).toBeCloseTo(0.5, 5)
  })

  it('clamps below 0', () => {
    const act = acts[0]
    expect(normaliseLocalScalar(-0.1, act, acts)).toBe(0)
  })

  it('clamps above 1', () => {
    const act = acts[acts.length - 1]
    expect(normaliseLocalScalar(1.5, act, acts)).toBe(1)
  })
})
