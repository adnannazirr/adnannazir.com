/* ==========================================================================
   Board state manifest tests — tests/board-states.test.ts
   Tests: element budget cap, manifest integrity.
   ========================================================================== */

import { describe, it, expect } from 'vitest'
import {
  ALL_ERA_GROUPS,
  ELEMENT_BUDGET_CAP,
  totalElementCount,
} from '@/lib/board/board-states'

describe('element budget', () => {
  it('total element count stays within the 400-element cap', () => {
    const count = totalElementCount(ALL_ERA_GROUPS)
    expect(count).toBeLessThanOrEqual(ELEMENT_BUDGET_CAP)
  })

  it('every group has at least one element', () => {
    ALL_ERA_GROUPS.forEach((group) => {
      expect(group.elements.length).toBeGreaterThan(0)
    })
  })

  it('all element IDs are unique across groups', () => {
    const ids = ALL_ERA_GROUPS.flatMap((g) => g.elements.map((e) => e.id))
    const unique = new Set(ids)
    expect(unique.size).toBe(ids.length)
  })

  it('drawOrder values start at 1 and are unique within each group', () => {
    ALL_ERA_GROUPS.forEach((group) => {
      const orders = group.elements.map((e) => e.drawOrder)
      const uniqueOrders = new Set(orders)
      expect(uniqueOrders.size).toBe(orders.length)
      expect(Math.min(...orders)).toBe(1)
    })
  })

  it('G-EDX group has all elements in dead state', () => {
    const edx = ALL_ERA_GROUPS.find((g) => g.id === 'G-EDX')!
    edx.elements.forEach((el) => {
      expect(el.initialState).toBe('dead')
    })
  })
})
