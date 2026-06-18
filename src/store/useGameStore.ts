import { create } from 'zustand'

import {
  KEY_BINDINGS,
  createInitialMatchState,
  setControlState,
  tickMatch,
  triggerAttack,
  type MatchState,
} from '@/utils/combat'

type GameStore = MatchState & {
  pressKey: (key: string) => void
  releaseKey: (key: string) => void
  resetMatch: () => void
  tick: (delta: number) => void
}

function normalizeKey(key: string) {
  return key.length === 1 ? key.toLowerCase() : key
}

function selectMatchState(state: GameStore): MatchState {
  return {
    fighters: state.fighters,
    controls: state.controls,
    winner: state.winner,
    phase: state.phase,
    shake: state.shake,
    bursts: state.bursts,
    clock: state.clock,
  }
}

export const useGameStore = create<GameStore>((set) => ({
  ...createInitialMatchState(),
  pressKey: (rawKey) =>
    set((state) => {
      const key = normalizeKey(rawKey)
      const binding = KEY_BINDINGS[key]

      if (!binding) {
        return {}
      }

      const controls = setControlState(state.controls, binding.fighterId, binding.action, true)
      let nextState: MatchState = {
        ...selectMatchState(state),
        controls,
      }

      if (binding.action === 'attack' && !state.controls[binding.fighterId].attack) {
        nextState = triggerAttack(nextState, binding.fighterId)
      }

      return nextState
    }),
  releaseKey: (rawKey) =>
    set((state) => {
      const key = normalizeKey(rawKey)
      const binding = KEY_BINDINGS[key]

      if (!binding) {
        return {}
      }

      return {
        controls: setControlState(state.controls, binding.fighterId, binding.action, false),
      }
    }),
  resetMatch: () => set(() => createInitialMatchState()),
  tick: (delta) =>
    set((state) => {
      if (delta <= 0) {
        return {}
      }

      return tickMatch(selectMatchState(state), delta)
    }),
}))
