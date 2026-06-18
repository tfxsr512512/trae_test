import { describe, expect, it } from 'vitest'

import {
  ATTACK_DAMAGE,
  GUARD_DAMAGE,
  MAX_HEALTH,
  createInitialMatchState,
  setControlState,
  tickMatch,
  triggerAttack,
} from '@/utils/combat'

describe('combat rules', () => {
  it('deals full damage when defender is in range and not guarding', () => {
    const state = createInitialMatchState()
    state.fighters[0].x = 320
    state.fighters[1].x = 410

    const next = triggerAttack(state, 'alpha')

    expect(next.fighters[1].health).toBe(MAX_HEALTH - ATTACK_DAMAGE)
    expect(next.bursts[0]?.kind).toBe('hit')
  })

  it('reduces damage when defender is guarding', () => {
    const state = createInitialMatchState()
    state.fighters[0].x = 320
    state.fighters[1].x = 410
    state.controls = setControlState(state.controls, 'beta', 'guard', true)

    const next = triggerAttack(state, 'alpha')

    expect(next.fighters[1].health).toBe(MAX_HEALTH - GUARD_DAMAGE)
    expect(next.bursts[0]?.kind).toBe('guard')
  })

  it('moves fighters according to held movement keys during tick', () => {
    const state = createInitialMatchState()
    state.controls = setControlState(state.controls, 'alpha', 'right', true)

    const next = tickMatch(state, 0.25)

    expect(next.fighters[0].x).toBeGreaterThan(state.fighters[0].x)
    expect(next.fighters[0].action).toBe('move')
  })

  it('declares a winner when one fighter reaches zero health', () => {
    const state = createInitialMatchState()
    state.fighters[0].x = 320
    state.fighters[1].x = 410
    state.fighters[1].health = ATTACK_DAMAGE

    const next = triggerAttack(state, 'alpha')

    expect(next.winner).toBe('alpha')
    expect(next.phase).toBe('finished')
    expect(next.fighters[1].health).toBe(0)
  })
})
