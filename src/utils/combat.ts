export type FighterId = 'alpha' | 'beta'
export type FighterAction = 'idle' | 'move' | 'attack' | 'guard' | 'hit' | 'down'
export type ControlAction = 'left' | 'right' | 'attack' | 'guard'

export type ControlState = Record<ControlAction, boolean>
export type ControlsMap = Record<FighterId, ControlState>

export type FighterState = {
  id: FighterId
  name: string
  health: number
  x: number
  y: number
  direction: 1 | -1
  primaryColor: string
  accentColor: string
  isGuarding: boolean
  action: FighterAction
  attackCooldown: number
  attackTimer: number
  hitCooldown: number
  flashTimer: number
}

export type HitBurst = {
  id: number
  x: number
  y: number
  ttl: number
  kind: 'hit' | 'guard'
}

export type MatchState = {
  fighters: [FighterState, FighterState]
  controls: ControlsMap
  winner: FighterId | null
  phase: 'fight' | 'finished'
  shake: number
  bursts: HitBurst[]
  clock: number
}

export const STAGE_WIDTH = 860
export const MAX_HEALTH = 100
export const MOVE_SPEED = 240
export const ATTACK_RANGE = 132
export const ATTACK_DAMAGE = 16
export const GUARD_DAMAGE = 6
export const ATTACK_DURATION = 0.18
export const ATTACK_COOLDOWN = 0.62
export const HIT_STUN = 0.28
export const GUARD_STUN = 0.12
export const HIT_FLASH = 0.14
export const KNOCKBACK = 52
export const GUARD_KNOCKBACK = 18
const FLOOR_Y = 0
const MIN_DISTANCE = 72
const BURST_TTL = 0.32

export const CONTROL_SCHEMES = [
  {
    id: 'alpha' as FighterId,
    name: 'RX-ALPHA',
    accent: '#44f2ff',
    keys: [
      { label: '移动', value: 'A / D' },
      { label: '攻击', value: 'F' },
      { label: '防御', value: 'G' },
    ],
  },
  {
    id: 'beta' as FighterId,
    name: 'BZ-BETA',
    accent: '#ff7a45',
    keys: [
      { label: '移动', value: 'J / L' },
      { label: '攻击', value: 'U' },
      { label: '防御', value: 'I' },
    ],
  },
] as const

export const KEY_BINDINGS: Record<string, { fighterId: FighterId; action: ControlAction }> = {
  a: { fighterId: 'alpha', action: 'left' },
  d: { fighterId: 'alpha', action: 'right' },
  f: { fighterId: 'alpha', action: 'attack' },
  g: { fighterId: 'alpha', action: 'guard' },
  j: { fighterId: 'beta', action: 'left' },
  l: { fighterId: 'beta', action: 'right' },
  u: { fighterId: 'beta', action: 'attack' },
  i: { fighterId: 'beta', action: 'guard' },
}

const INITIAL_CONTROLS: ControlsMap = {
  alpha: { left: false, right: false, attack: false, guard: false },
  beta: { left: false, right: false, attack: false, guard: false },
}

function createFighter(id: FighterId): FighterState {
  if (id === 'alpha') {
    return {
      id,
      name: 'RX-ALPHA',
      health: MAX_HEALTH,
      x: 220,
      y: FLOOR_Y,
      direction: 1,
      primaryColor: '#44f2ff',
      accentColor: '#d8ffff',
      isGuarding: false,
      action: 'idle',
      attackCooldown: 0,
      attackTimer: 0,
      hitCooldown: 0,
      flashTimer: 0,
    }
  }

  return {
    id,
    name: 'BZ-BETA',
    health: MAX_HEALTH,
    x: 640,
    y: FLOOR_Y,
    direction: -1,
    primaryColor: '#ff7a45',
    accentColor: '#ffe1b2',
    isGuarding: false,
    action: 'idle',
    attackCooldown: 0,
    attackTimer: 0,
    hitCooldown: 0,
    flashTimer: 0,
  }
}

function cloneFighter(fighter: FighterState): FighterState {
  return { ...fighter }
}

function cloneMatchState(state: MatchState): MatchState {
  return {
    ...state,
    fighters: [cloneFighter(state.fighters[0]), cloneFighter(state.fighters[1])],
    controls: {
      alpha: { ...state.controls.alpha },
      beta: { ...state.controls.beta },
    },
    bursts: state.bursts.map((burst) => ({ ...burst })),
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function resolveFacing(fighters: [FighterState, FighterState]) {
  const [alpha, beta] = fighters
  alpha.direction = alpha.x <= beta.x ? 1 : -1
  beta.direction = beta.x >= alpha.x ? -1 : 1
}

function resolveSpacing(fighters: [FighterState, FighterState]) {
  const [alpha, beta] = fighters
  const gap = Math.abs(beta.x - alpha.x)

  if (gap >= MIN_DISTANCE) {
    return
  }

  const push = (MIN_DISTANCE - gap) / 2

  if (alpha.x <= beta.x) {
    alpha.x = clamp(alpha.x - push, 72, STAGE_WIDTH - 72)
    beta.x = clamp(beta.x + push, 72, STAGE_WIDTH - 72)
  } else {
    alpha.x = clamp(alpha.x + push, 72, STAGE_WIDTH - 72)
    beta.x = clamp(beta.x - push, 72, STAGE_WIDTH - 72)
  }
}

function applyActionState(fighter: FighterState, controls: ControlState, delta: number) {
  fighter.attackCooldown = Math.max(0, fighter.attackCooldown - delta)
  fighter.attackTimer = Math.max(0, fighter.attackTimer - delta)
  fighter.hitCooldown = Math.max(0, fighter.hitCooldown - delta)
  fighter.flashTimer = Math.max(0, fighter.flashTimer - delta)

  if (fighter.health <= 0) {
    fighter.action = 'down'
    fighter.isGuarding = false
    return
  }

  if (fighter.hitCooldown > 0) {
    fighter.action = 'hit'
    fighter.isGuarding = false
    return
  }

  if (fighter.attackTimer > 0) {
    fighter.action = 'attack'
    fighter.isGuarding = false
    return
  }

  const moveDirection = (controls.left ? -1 : 0) + (controls.right ? 1 : 0)
  const canGuard = controls.guard && moveDirection === 0

  fighter.isGuarding = canGuard

  if (canGuard) {
    fighter.action = 'guard'
    return
  }

  if (moveDirection !== 0) {
    fighter.action = 'move'
    fighter.x = clamp(fighter.x + moveDirection * MOVE_SPEED * delta, 72, STAGE_WIDTH - 72)
    return
  }

  fighter.action = 'idle'
}

function createBurst(state: MatchState, x: number, kind: HitBurst['kind']): HitBurst {
  return {
    id: Math.round(state.clock * 1000) + state.bursts.length + 1,
    x,
    y: 118,
    ttl: BURST_TTL,
    kind,
  }
}

function canAttack(fighter: FighterState): boolean {
  return fighter.health > 0 && fighter.attackCooldown <= 0 && fighter.attackTimer <= 0 && fighter.hitCooldown <= 0
}

export function createInitialMatchState(): MatchState {
  const state: MatchState = {
    fighters: [createFighter('alpha'), createFighter('beta')],
    controls: {
      alpha: { ...INITIAL_CONTROLS.alpha },
      beta: { ...INITIAL_CONTROLS.beta },
    },
    winner: null,
    phase: 'fight',
    shake: 0,
    bursts: [],
    clock: 0,
  }

  resolveFacing(state.fighters)
  return state
}

export function setControlState(
  controls: ControlsMap,
  fighterId: FighterId,
  action: ControlAction,
  pressed: boolean,
): ControlsMap {
  return {
    alpha: { ...controls.alpha },
    beta: { ...controls.beta },
    [fighterId]: {
      ...controls[fighterId],
      [action]: pressed,
    },
  }
}

export function tickMatch(state: MatchState, delta: number): MatchState {
  const next = cloneMatchState(state)
  next.clock += delta
  next.shake = Math.max(0, next.shake - delta * 4)
  next.bursts = next.bursts
    .map((burst) => ({ ...burst, ttl: burst.ttl - delta }))
    .filter((burst) => burst.ttl > 0)

  applyActionState(next.fighters[0], next.controls.alpha, delta)
  applyActionState(next.fighters[1], next.controls.beta, delta)
  resolveSpacing(next.fighters)
  resolveFacing(next.fighters)

  return next
}

export function triggerAttack(state: MatchState, attackerId: FighterId): MatchState {
  const next = cloneMatchState(state)

  if (next.phase === 'finished') {
    return next
  }

  const attackerIndex = attackerId === 'alpha' ? 0 : 1
  const defenderIndex = attackerIndex === 0 ? 1 : 0
  const attacker = next.fighters[attackerIndex]
  const defender = next.fighters[defenderIndex]

  if (!canAttack(attacker)) {
    return next
  }

  attacker.attackTimer = ATTACK_DURATION
  attacker.attackCooldown = ATTACK_COOLDOWN
  attacker.action = 'attack'
  attacker.isGuarding = false

  const expectedDirection = defender.x >= attacker.x ? 1 : -1
  const inRange = Math.abs(defender.x - attacker.x) <= ATTACK_RANGE && attacker.direction === expectedDirection

  if (!inRange || defender.health <= 0) {
    return next
  }

  const defenderControls = next.controls[defender.id]
  const guardActive = defenderControls.guard && defender.attackTimer <= 0 && defender.hitCooldown <= 0
  const damage = guardActive ? GUARD_DAMAGE : ATTACK_DAMAGE
  const knockback = guardActive ? GUARD_KNOCKBACK : KNOCKBACK
  const burstKind: HitBurst['kind'] = guardActive ? 'guard' : 'hit'

  defender.health = clamp(defender.health - damage, 0, MAX_HEALTH)
  defender.hitCooldown = defender.health <= 0 ? HIT_STUN * 1.6 : guardActive ? GUARD_STUN : HIT_STUN
  defender.flashTimer = HIT_FLASH
  defender.isGuarding = guardActive
  defender.action = defender.health <= 0 ? 'down' : guardActive ? 'guard' : 'hit'
  defender.x = clamp(defender.x + attacker.direction * knockback, 72, STAGE_WIDTH - 72)

  next.bursts = [createBurst(next, (attacker.x + defender.x) / 2, burstKind), ...next.bursts].slice(0, 6)
  next.shake = guardActive ? 0.45 : 1

  resolveSpacing(next.fighters)
  resolveFacing(next.fighters)

  if (defender.health <= 0) {
    next.phase = 'finished'
    next.winner = attacker.id
  }

  return next
}
