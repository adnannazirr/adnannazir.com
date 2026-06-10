/* ==========================================================================
   Board Renderer Interface — lib/board/renderer-types.ts
   The V2 seam. MVP ships SvgBoardRenderer behind this contract.
   V2 adds GlBoardRenderer behind the same props.
   TraceCanvas selects the implementation from capabilities.gpuTier.
   Nothing above this file changes in V2.
   ========================================================================== */

import type { TraceSignal } from '@/lib/runtime/scalar'
import type { BoardStateManifest } from '@/lib/board/board-states'

export type ViewportClass = 'mobile' | 'desktop'

export interface BoardRendererProps {
  states: BoardStateManifest
  scalar$: TraceSignal
  viewportClass: ViewportClass
  era: string
}

/* The component contract every board renderer must satisfy. */
export type BoardRenderer = React.ComponentType<BoardRendererProps>
