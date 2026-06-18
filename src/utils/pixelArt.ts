import type { FighterAction, FighterState } from '@/utils/combat'

type PixelTone = 'primary' | 'accent' | 'trim' | 'shadow'

type PixelBlock = {
  x: number
  y: number
  tone: PixelTone
}

export const PIXEL_SIZE = 10

const HEAD: PixelBlock[] = [
  { x: 4, y: 1, tone: 'trim' },
  { x: 5, y: 1, tone: 'accent' },
  { x: 6, y: 1, tone: 'accent' },
  { x: 7, y: 1, tone: 'trim' },
  { x: 4, y: 2, tone: 'primary' },
  { x: 5, y: 2, tone: 'accent' },
  { x: 6, y: 2, tone: 'accent' },
  { x: 7, y: 2, tone: 'primary' },
  { x: 5, y: 3, tone: 'primary' },
  { x: 6, y: 3, tone: 'primary' },
]

const TORSO: PixelBlock[] = [
  { x: 3, y: 4, tone: 'trim' },
  { x: 4, y: 4, tone: 'primary' },
  { x: 5, y: 4, tone: 'accent' },
  { x: 6, y: 4, tone: 'accent' },
  { x: 7, y: 4, tone: 'primary' },
  { x: 8, y: 4, tone: 'trim' },
  { x: 3, y: 5, tone: 'shadow' },
  { x: 4, y: 5, tone: 'primary' },
  { x: 5, y: 5, tone: 'accent' },
  { x: 6, y: 5, tone: 'accent' },
  { x: 7, y: 5, tone: 'primary' },
  { x: 8, y: 5, tone: 'shadow' },
  { x: 4, y: 6, tone: 'primary' },
  { x: 5, y: 6, tone: 'primary' },
  { x: 6, y: 6, tone: 'primary' },
  { x: 7, y: 6, tone: 'primary' },
  { x: 4, y: 7, tone: 'shadow' },
  { x: 5, y: 7, tone: 'primary' },
  { x: 6, y: 7, tone: 'primary' },
  { x: 7, y: 7, tone: 'shadow' },
  { x: 5, y: 8, tone: 'trim' },
  { x: 6, y: 8, tone: 'trim' },
]

const REAR_ARM: PixelBlock[] = [
  { x: 2, y: 4, tone: 'shadow' },
  { x: 2, y: 5, tone: 'primary' },
  { x: 1, y: 6, tone: 'shadow' },
  { x: 2, y: 6, tone: 'primary' },
  { x: 2, y: 7, tone: 'trim' },
]

const FRONT_ARM_IDLE: PixelBlock[] = [
  { x: 9, y: 4, tone: 'primary' },
  { x: 9, y: 5, tone: 'accent' },
  { x: 10, y: 6, tone: 'primary' },
  { x: 10, y: 7, tone: 'trim' },
]

const FRONT_ARM_ATTACK: PixelBlock[] = [
  { x: 9, y: 4, tone: 'primary' },
  { x: 10, y: 4, tone: 'accent' },
  { x: 11, y: 4, tone: 'accent' },
  { x: 12, y: 4, tone: 'trim' },
  { x: 13, y: 4, tone: 'accent' },
  { x: 14, y: 4, tone: 'trim' },
]

const FRONT_ARM_GUARD: PixelBlock[] = [
  { x: 8, y: 3, tone: 'trim' },
  { x: 9, y: 3, tone: 'accent' },
  { x: 9, y: 4, tone: 'primary' },
  { x: 8, y: 5, tone: 'primary' },
]

const LEGS_IDLE: PixelBlock[] = [
  { x: 4, y: 9, tone: 'shadow' },
  { x: 4, y: 10, tone: 'primary' },
  { x: 4, y: 11, tone: 'trim' },
  { x: 7, y: 9, tone: 'shadow' },
  { x: 7, y: 10, tone: 'primary' },
  { x: 7, y: 11, tone: 'trim' },
]

const LEGS_STEP_A: PixelBlock[] = [
  { x: 4, y: 9, tone: 'shadow' },
  { x: 4, y: 10, tone: 'primary' },
  { x: 3, y: 11, tone: 'trim' },
  { x: 7, y: 9, tone: 'shadow' },
  { x: 7, y: 10, tone: 'primary' },
  { x: 8, y: 11, tone: 'trim' },
]

const LEGS_STEP_B: PixelBlock[] = [
  { x: 4, y: 9, tone: 'shadow' },
  { x: 4, y: 10, tone: 'primary' },
  { x: 5, y: 11, tone: 'trim' },
  { x: 7, y: 9, tone: 'shadow' },
  { x: 7, y: 10, tone: 'primary' },
  { x: 6, y: 11, tone: 'trim' },
]

const LEGS_DOWN: PixelBlock[] = [
  { x: 4, y: 10, tone: 'shadow' },
  { x: 5, y: 10, tone: 'primary' },
  { x: 6, y: 10, tone: 'trim' },
  { x: 7, y: 10, tone: 'shadow' },
]

function getPalette(fighter: FighterState) {
  return {
    primary: fighter.primaryColor,
    accent: fighter.accentColor,
    trim: '#f3f7ff',
    shadow: '#1a2238',
  }
}

function shiftBlocks(blocks: PixelBlock[], dx: number, dy: number): PixelBlock[] {
  return blocks.map((block) => ({
    ...block,
    x: block.x + dx,
    y: block.y + dy,
  }))
}

function resolveFrontArm(action: FighterAction, moveFrame: number): PixelBlock[] {
  if (action === 'attack') {
    return FRONT_ARM_ATTACK
  }

  if (action === 'guard') {
    return FRONT_ARM_GUARD
  }

  if (action === 'move' && moveFrame === 1) {
    return shiftBlocks(FRONT_ARM_IDLE, 0, -1)
  }

  return FRONT_ARM_IDLE
}

function resolveLegs(action: FighterAction, moveFrame: number): PixelBlock[] {
  if (action === 'down') {
    return LEGS_DOWN
  }

  if (action === 'move') {
    return moveFrame === 0 ? LEGS_STEP_A : LEGS_STEP_B
  }

  return LEGS_IDLE
}

export function getMechBlocks(fighter: FighterState, clock: number) {
  const moveFrame = Math.floor(clock * 8) % 2
  const armBlocks = resolveFrontArm(fighter.action, moveFrame)
  const legBlocks = resolveLegs(fighter.action, moveFrame)
  const yOffset = fighter.action === 'move' && moveFrame === 1 ? -1 : 0
  const baseBlocks = [...HEAD, ...TORSO, ...REAR_ARM, ...armBlocks, ...legBlocks]
  const palette = getPalette(fighter)

  return baseBlocks.map((block) => ({
    x: block.x,
    y: block.y + yOffset,
    color: palette[block.tone],
  }))
}
