import { Shield, Sword, TimerReset } from 'lucide-react'

import { MAX_HEALTH, type FighterId, type FighterState } from '@/utils/combat'

type HudPanelProps = {
  fighters: [FighterState, FighterState]
  winner: FighterId | null
}

function formatStatus(fighter: FighterState) {
  if (fighter.health <= 0) {
    return '击倒'
  }

  if (fighter.action === 'attack') {
    return '进攻中'
  }

  if (fighter.action === 'guard') {
    return '防御中'
  }

  if (fighter.action === 'hit') {
    return '受击'
  }

  if (fighter.action === 'move') {
    return '机动'
  }

  return '待机'
}

function HealthBar({ fighter }: { fighter: FighterState }) {
  const width = `${(fighter.health / MAX_HEALTH) * 100}%`

  return (
    <div className="pixel-panel flex-1 min-w-0 px-4 py-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="font-display text-xs uppercase tracking-[0.28em] text-slate-300">{fighter.id === 'alpha' ? 'PLAYER 01' : 'PLAYER 02'}</p>
          <h2 className="mt-2 text-lg font-semibold text-white">{fighter.name}</h2>
        </div>
        <div
          className="rounded-none border px-2 py-1 text-[11px] uppercase tracking-[0.18em] text-white"
          style={{ borderColor: fighter.primaryColor, boxShadow: `0 0 0 2px ${fighter.primaryColor}33 inset` }}
        >
          {formatStatus(fighter)}
        </div>
      </div>

      <div className="h-5 border-2 border-slate-700 bg-slate-950/80 p-[3px] shadow-[inset_0_0_0_2px_rgba(15,23,42,0.6)]">
        <div
          className="h-full transition-all duration-150"
          style={{
            width,
            background: `linear-gradient(90deg, ${fighter.primaryColor} 0%, ${fighter.accentColor} 100%)`,
            boxShadow: `0 0 18px ${fighter.primaryColor}88`,
          }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-slate-400">
        <span className="inline-flex items-center gap-2">
          <Shield className="h-3.5 w-3.5" />
          {fighter.isGuarding ? '格挡激活' : '护甲在线'}
        </span>
        <span>{fighter.health} HP</span>
      </div>
    </div>
  )
}

export function HudPanel({ fighters, winner }: HudPanelProps) {
  const [alpha, beta] = fighters

  return (
    <section className="grid gap-4 xl:grid-cols-[1fr_auto_1fr]">
      <HealthBar fighter={alpha} />

      <div className="pixel-panel flex min-h-[150px] flex-col items-center justify-center px-5 py-4 text-center">
        <p className="font-display text-xs uppercase tracking-[0.32em] text-cyan-200">STEEL ARENA</p>
        <h1 className="mt-3 font-display text-2xl uppercase tracking-[0.28em] text-white md:text-3xl">像素机甲对战</h1>
        <p className="mt-3 max-w-[22rem] text-sm leading-6 text-slate-300">
          双人同屏对战，靠走位拉扯距离，用攻击抢节奏，用防御吃掉关键伤害。
        </p>

        <div className="mt-5 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-slate-400">
          <span className="inline-flex items-center gap-2">
            <Sword className="h-3.5 w-3.5" />
            近战冲突
          </span>
          <span className="inline-flex items-center gap-2">
            <TimerReset className="h-3.5 w-3.5" />
            {winner ? '战斗结束' : '实时对战'}
          </span>
        </div>
      </div>

      <HealthBar fighter={beta} />
    </section>
  )
}
