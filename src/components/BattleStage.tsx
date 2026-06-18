import { Shield, Swords } from 'lucide-react'

import { MechSprite } from '@/components/MechSprite'
import { STAGE_WIDTH, type FighterState, type HitBurst } from '@/utils/combat'

type BattleStageProps = {
  fighters: [FighterState, FighterState]
  bursts: HitBurst[]
  shake: number
  clock: number
}

function centerNotice(fighters: [FighterState, FighterState]) {
  if (fighters.some((fighter) => fighter.action === 'attack')) {
    return {
      icon: <Swords className="h-4 w-4" />,
      label: '攻击命令已执行',
    }
  }

  if (fighters.some((fighter) => fighter.isGuarding)) {
    return {
      icon: <Shield className="h-4 w-4" />,
      label: '护盾正在吸收冲击',
    }
  }

  return {
    icon: <Swords className="h-4 w-4" />,
    label: '拉近距离后发动近战重击',
  }
}

export function BattleStage({ fighters, bursts, shake, clock }: BattleStageProps) {
  const offsetX = Math.sin(clock * 50) * shake * 8
  const offsetY = Math.cos(clock * 36) * shake * 6
  const notice = centerNotice(fighters)

  return (
    <section className="pixel-panel relative overflow-hidden px-4 py-4 md:px-6 md:py-6">
      <div className="pointer-events-none absolute inset-0 opacity-40 mix-blend-screen">
        <div className="absolute inset-x-0 top-0 h-36 bg-[radial-gradient(circle_at_top,rgba(68,242,255,0.22),transparent_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-[radial-gradient(circle_at_bottom,rgba(255,122,69,0.18),transparent_72%)]" />
      </div>

      <div
        className="scanlines relative aspect-[16/9] overflow-hidden border-2 border-slate-800 bg-[#08101e] transition-transform duration-75"
        style={{ transform: `translate(${offsetX}px, ${offsetY}px)` }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#091423_0%,#132b4f_40%,#0f1e3d_70%,#08101e_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08)_0,transparent_28%),radial-gradient(circle_at_80%_18%,rgba(68,242,255,0.18)_0,transparent_22%),radial-gradient(circle_at_60%_30%,rgba(255,122,69,0.12)_0,transparent_24%)]" />
        <div className="absolute inset-x-0 bottom-[28%] h-[22%] bg-[repeating-linear-gradient(90deg,rgba(99,102,241,0.16)_0,rgba(99,102,241,0.16)_12px,transparent_12px,transparent_24px)] opacity-40" />

        <div className="absolute inset-x-0 bottom-[26%] h-14 border-y-2 border-cyan-300/30 bg-[linear-gradient(180deg,#0d1a2b_0%,#112947_100%)] shadow-[0_0_24px_rgba(68,242,255,0.14)]" />
        <div className="absolute inset-x-0 bottom-[17%] h-[11%] bg-[repeating-linear-gradient(90deg,#1f2937_0,#1f2937_16px,#111827_16px,#111827_32px)]" />
        <div className="absolute inset-x-0 bottom-[17%] h-[2px] bg-cyan-300/60 shadow-[0_0_18px_rgba(68,242,255,0.45)]" />

        <div className="absolute inset-x-0 bottom-[28%] top-[18%]">
          <div className="absolute left-[9%] top-[14%] h-[46%] w-20 border-x-4 border-t-4 border-cyan-300/20 bg-slate-950/18" />
          <div className="absolute left-[20%] top-[8%] h-[52%] w-16 border-x-4 border-t-4 border-cyan-300/10 bg-slate-950/12" />
          <div className="absolute right-[14%] top-[16%] h-[42%] w-24 border-x-4 border-t-4 border-orange-300/20 bg-slate-950/18" />
          <div className="absolute right-[26%] top-[10%] h-[48%] w-16 border-x-4 border-t-4 border-orange-300/10 bg-slate-950/12" />
        </div>

        <div className="absolute left-1/2 top-6 z-10 -translate-x-1/2 border border-cyan-300/30 bg-slate-950/60 px-4 py-2 text-xs uppercase tracking-[0.22em] text-slate-200 backdrop-blur-sm">
          <span className="inline-flex items-center gap-2">
            {notice.icon}
            {notice.label}
          </span>
        </div>

        {bursts.map((burst) => (
          <div
            key={burst.id}
            className="absolute z-30 h-10 w-10 -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${(burst.x / STAGE_WIDTH) * 100}%`,
              top: `${burst.y}px`,
              opacity: Math.max(0.2, burst.ttl / 0.32),
            }}
          >
            <div
              className="absolute left-4 top-4 h-2 w-2"
              style={{
                backgroundColor: burst.kind === 'guard' ? '#d8ffff' : '#ffd37a',
                boxShadow: burst.kind === 'guard' ? '0 0 14px #d8ffff' : '0 0 14px #ffd37a',
              }}
            />
            <div
              className="absolute left-1 top-4 h-2 w-2"
              style={{
                backgroundColor: burst.kind === 'guard' ? '#44f2ff' : '#ff7a45',
              }}
            />
            <div
              className="absolute left-7 top-2 h-2 w-2"
              style={{
                backgroundColor: burst.kind === 'guard' ? '#44f2ff' : '#ffd37a',
              }}
            />
            <div
              className="absolute left-7 top-7 h-2 w-2"
              style={{
                backgroundColor: burst.kind === 'guard' ? '#d8ffff' : '#ffe1b2',
              }}
            />
          </div>
        ))}

        <MechSprite fighter={fighters[0]} stageWidth={STAGE_WIDTH} clock={clock} />
        <MechSprite fighter={fighters[1]} stageWidth={STAGE_WIDTH} clock={clock} />
      </div>
    </section>
  )
}
