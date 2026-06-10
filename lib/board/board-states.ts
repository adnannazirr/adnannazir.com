/* ==========================================================================
   Board State Manifests — lib/board/board-states.ts
   Declares every SVG element per era group with its draw order.
   The timeline factory consumes this order; designers re-sequence here.
   A unit test sums elements and fails above the 400-element cap.
   V1: Manifests are stubs — populated as SVG assets are authored in Week 2.
   ========================================================================== */

export type BoardElementState = 'rest' | 'active' | 'dead' | 'receded'

export interface BoardElement {
  id: string
  type: 'bank' | 'form-node' | 'logic-block' | 'relay' | 'port' | 'plate' | 'junction' | 'connection'
  drawOrder: number
  initialState: BoardElementState
}

export interface BoardEraGroup {
  id: string
  label: string
  elements: BoardElement[]
}

export interface BoardStateManifest {
  era: string
  groups: BoardEraGroup[]
}

/* -------------------------------------------------------------------------
   Era group manifests — V1 stubs, populated in Week 2 as assets are authored
   ------------------------------------------------------------------------- */

export const G_2016: BoardEraGroup = {
  id: 'G-2016',
  label: 'Foundation (2015–2017)',
  elements: [
    { id: 'g2016-bank-01', type: 'bank', drawOrder: 1, initialState: 'rest' },
    { id: 'g2016-port-01', type: 'port', drawOrder: 2, initialState: 'rest' },
    { id: 'g2016-conn-01', type: 'connection', drawOrder: 3, initialState: 'rest' },
    { id: 'g2016-form-01', type: 'form-node', drawOrder: 4, initialState: 'rest' },
  ],
}

export const G_2018_ADD: BoardEraGroup = {
  id: 'G-2018-add',
  label: 'Wix Code / Corvid Addition',
  elements: [
    { id: 'g2018-logic-01', type: 'logic-block', drawOrder: 1, initialState: 'rest' },
    { id: 'g2018-relay-01', type: 'relay', drawOrder: 2, initialState: 'rest' },
    { id: 'g2018-conn-01', type: 'connection', drawOrder: 3, initialState: 'rest' },
  ],
}

export const G_2020_ADD: BoardEraGroup = {
  id: 'G-2020-add',
  label: 'Velo Addition',
  elements: [
    { id: 'g2020-bank-01', type: 'bank', drawOrder: 1, initialState: 'rest' },
    { id: 'g2020-logic-01', type: 'logic-block', drawOrder: 2, initialState: 'rest' },
    { id: 'g2020-plate-01', type: 'plate', drawOrder: 3, initialState: 'rest' },
    { id: 'g2020-conn-01', type: 'connection', drawOrder: 4, initialState: 'rest' },
    { id: 'g2020-conn-02', type: 'connection', drawOrder: 5, initialState: 'rest' },
  ],
}

export const G_EDX: BoardEraGroup = {
  id: 'G-EDX',
  label: 'Editor X (discontinued)',
  elements: [
    { id: 'gedx-bank-01', type: 'bank', drawOrder: 1, initialState: 'dead' },
    { id: 'gedx-relay-01', type: 'relay', drawOrder: 2, initialState: 'dead' },
    { id: 'gedx-conn-01', type: 'connection', drawOrder: 3, initialState: 'dead' },
    { id: 'gedx-form-01', type: 'form-node', drawOrder: 4, initialState: 'dead' },
  ],
}

export const G_2022_ALIGN: BoardEraGroup = {
  id: 'G-2022-align',
  label: 'Transition / Realignment',
  elements: [
    { id: 'g2022-relay-01', type: 'relay', drawOrder: 1, initialState: 'rest' },
    { id: 'g2022-conn-01', type: 'connection', drawOrder: 2, initialState: 'rest' },
  ],
}

export const G_2026_ADD: BoardEraGroup = {
  id: 'G-2026-add',
  label: 'Wix Studio / Legend Partner',
  elements: [
    { id: 'g2026-bank-01', type: 'bank', drawOrder: 1, initialState: 'active' },
    { id: 'g2026-logic-01', type: 'logic-block', drawOrder: 2, initialState: 'active' },
    { id: 'g2026-plate-01', type: 'plate', drawOrder: 3, initialState: 'active' },
    { id: 'g2026-conn-01', type: 'connection', drawOrder: 4, initialState: 'active' },
    { id: 'g2026-conn-02', type: 'connection', drawOrder: 5, initialState: 'active' },
  ],
}

export const G_JUNCTIONS: BoardEraGroup = {
  id: 'G-JUNCTIONS',
  label: 'Career Junctions',
  elements: [
    { id: 'gjunc-junction-01', type: 'junction', drawOrder: 1, initialState: 'rest' },
    { id: 'gjunc-junction-02', type: 'junction', drawOrder: 2, initialState: 'rest' },
    { id: 'gjunc-junction-03', type: 'junction', drawOrder: 3, initialState: 'rest' },
    { id: 'gjunc-conn-01', type: 'connection', drawOrder: 4, initialState: 'rest' },
  ],
}

export const G_TERMINAL: BoardEraGroup = {
  id: 'G-TERMINAL',
  label: 'Terminal Node',
  elements: [
    { id: 'gterm-port-01', type: 'port', drawOrder: 1, initialState: 'active' },
    { id: 'gterm-conn-01', type: 'connection', drawOrder: 2, initialState: 'active' },
  ],
}

export const ALL_ERA_GROUPS = [
  G_2016,
  G_2018_ADD,
  G_2020_ADD,
  G_EDX,
  G_2022_ALIGN,
  G_2026_ADD,
  G_JUNCTIONS,
  G_TERMINAL,
]

export const ELEMENT_BUDGET_CAP = 400

export function totalElementCount(groups: BoardEraGroup[]): number {
  return groups.reduce((sum, g) => sum + g.elements.length, 0)
}
