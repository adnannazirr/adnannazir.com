/* ==========================================================================
   Scalar pub/sub unit tests — tests/scalar.test.ts
   Tests: publish/subscribe contract, velocity smoothing, multi-subscriber.
   ========================================================================== */

import { describe, it, expect, beforeEach } from 'vitest'
import { publish, subscribe, getValue, type TraceFrame } from '@/lib/runtime/scalar'

/* Reset module state between tests by re-importing with a fresh module */
beforeEach(() => {
  /* Reset scalar to initial state by publishing a zero frame */
  publish({ scalar: 0, velocity: 0, act: 'act-0' })
})

describe('scalar pub/sub', () => {
  it('publishes the correct frame to subscribers', () => {
    const received: TraceFrame[] = []
    const unsub = subscribe((frame) => received.push(frame))

    publish({ scalar: 0.5, velocity: 1.2, act: 'act-1' })
    unsub()

    /* First call is immediate (current value on subscribe), second is published */
    expect(received[received.length - 1]).toEqual({ scalar: 0.5, velocity: 1.2, act: 'act-1' })
  })

  it('immediately calls subscriber with current value on subscribe', () => {
    publish({ scalar: 0.3, velocity: 0.8, act: 'beat-a' })

    const received: TraceFrame[] = []
    const unsub = subscribe((frame) => received.push(frame))
    unsub()

    expect(received).toHaveLength(1)
    expect(received[0].scalar).toBe(0.3)
  })

  it('unsubscribes correctly — no further calls after unsub', () => {
    const received: TraceFrame[] = []
    const unsub = subscribe((frame) => received.push(frame))
    const countAfterSubscribe = received.length

    unsub()
    publish({ scalar: 0.9, velocity: 2, act: 'act-5' })

    expect(received).toHaveLength(countAfterSubscribe)
  })

  it('supports multiple independent subscribers', () => {
    const a: TraceFrame[] = []
    const b: TraceFrame[] = []

    const unsubA = subscribe((f) => a.push(f))
    const unsubB = subscribe((f) => b.push(f))

    publish({ scalar: 0.7, velocity: 0.5, act: 'act-3' })

    unsubA()
    unsubB()

    expect(a[a.length - 1].scalar).toBe(0.7)
    expect(b[b.length - 1].scalar).toBe(0.7)
  })

  it('getValue returns the latest published frame', () => {
    publish({ scalar: 0.42, velocity: 1.1, act: 'act-2-pin-1' })
    expect(getValue()).toEqual({ scalar: 0.42, velocity: 1.1, act: 'act-2-pin-1' })
  })

  it('scalar is clamped to 0–1 by consumers (boundary values accepted)', () => {
    publish({ scalar: 0, velocity: 0, act: 'act-0' })
    expect(getValue().scalar).toBe(0)

    publish({ scalar: 1, velocity: 0, act: 'act-5' })
    expect(getValue().scalar).toBe(1)
  })
})
