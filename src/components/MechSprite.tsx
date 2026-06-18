import { getMechBlocks, PIXEL_SIZE } from '@/utils/pixelArt'
import type { FighterState } from '@/utils/combat'

type MechSpriteProps = {
  fighter: FighterState
  stageWidth: number
  clock: number
}

export function MechSprite({ fighter, stageWidth, clock }: MechSpriteProps) {
  const blocks = getMechBlocks(fighter, clock)
  const bobOffset = fighter.action === 'move' ? Math.sin(clock * 14) * 4 : Math.sin(clock * 4 + fighter.x * 0.01) * 1.5
  const lean = fighter.action === 'attack' ? -6 : fighter.action === 'hit' ? 5 : 0
  const baseBottom = fighter.action === 'down' ? 64 : 78

  return (
    <div
      className="absolute z-20 h-[180px] w-[180px] transition-[left,bottom] duration-75"
      style={{
        left: `${(fighter.x / stageWidth) * 100}%`,
        bottom: `${baseBottom + bobOffset}px`,
        transform: 'translateX(-50%)',
        filter: fighter.flashTimer > 0 ? 'brightness(1.35)' : 'none',
      }}
    >
      <div
        className="relative h-full w-full origin-bottom transition-transform duration-100"
        style={{
          transform: `scaleX(${fighter.direction}) rotate(${lean}deg)`,
        }}
      >
        {blocks.map((block, index) => (
          <div
            key={`${fighter.id}-${index}-${block.x}-${block.y}`}
            className="absolute"
            style={{
              left: `${block.x * PIXEL_SIZE}px`,
              top: `${block.y * PIXEL_SIZE}px`,
              width: `${PIXEL_SIZE}px`,
              height: `${PIXEL_SIZE}px`,
              backgroundColor: block.color,
              boxShadow: 'inset -2px -2px 0 rgba(12, 18, 32, 0.25)',
            }}
          />
        ))}

        <div
          className="absolute left-[38px] top-[18px] h-[8px] w-[18px] opacity-80"
          style={{
            background: fighter.action === 'guard' ? 'linear-gradient(90deg, #ffffff, rgba(255,255,255,0.2))' : fighter.accentColor,
            boxShadow: `0 0 16px ${fighter.accentColor}`,
          }}
        />

        {fighter.action === 'move' && fighter.health > 0 ? (
          <div
            className="absolute left-[36px] top-[126px] h-3 w-16 opacity-50"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(241,245,249,0.8), transparent)',
            }}
          />
        ) : null}
      </div>
    </div>
  )
}
