/* ==========================================================================
   Scalar Pub/Sub — lib/runtime/scalar.ts
   The master runtime signal: one source of scroll truth.
   Subscribers receive { scalar, velocity, act } at rAF rate.
   Nothing else may create its own scroll listener or rAF loop.
   ~30 lines of mechanism; zero state libraries.
   ========================================================================== */

export interface TraceFrame {
  scalar:   number  /* 0–1 — normalised scroll progress across the entire journey */
  velocity: number  /* smoothed scroll velocity, pixels/frame                    */
  act:      string  /* id of the currently active act                            */
}

export type TraceSubscriber = (frame: TraceFrame) => void

/* Re-exported as the opaque type used by renderer-types.ts */
export interface TraceSignal {
  subscribe: (fn: TraceSubscriber) => () => void
  getValue:  () => TraceFrame
}

/* Internal state */
const subscribers = new Set<TraceSubscriber>()

let current: TraceFrame = { scalar: 0, velocity: 0, act: 'act-0' }

export function publish(frame: TraceFrame): void {
  current = frame
  subscribers.forEach((fn) => fn(frame))
}

export function subscribe(fn: TraceSubscriber): () => void {
  subscribers.add(fn)
  fn(current)
  return () => subscribers.delete(fn)
}

export function getValue(): TraceFrame {
  return current
}

export const traceSignal: TraceSignal = { subscribe, getValue }
