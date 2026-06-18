import { Gamepad2 } from 'lucide-react'

import { BattleStage } from '@/components/BattleStage'
import { ControlsPanel } from '@/components/ControlsPanel'
import { HudPanel } from '@/components/HudPanel'
import { ResultOverlay } from '@/components/ResultOverlay'
import { useGameLoop } from '@/hooks/useGameLoop'
import { useKeyboardControls } from '@/hooks/useKeyboardControls'
import { useGameStore } from '@/store/useGameStore'

export default function GamePage() {
  useKeyboardControls()
  useGameLoop()

  const fighters = useGameStore((state) => state.fighters)
  const winner = useGameStore((state) => state.winner)
  const bursts = useGameStore((state) => state.bursts)
  const shake = useGameStore((state) => state.shake)
  const clock = useGameStore((state) => state.clock)
  const resetMatch = useGameStore((state) => state.resetMatch)

  const winnerName = winner ? fighters.find((fighter) => fighter.id === winner)?.name ?? '' : ''

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,#133c69_0%,#07111f_38%,#050913_100%)]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(68,242,255,0.08)_0,transparent_26%,transparent_74%,rgba(255,122,69,0.08)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0,transparent_46%,rgba(2,6,23,0.56)_100%)]" />

      <div className="mx-auto flex min-h-screen w-full max-w-[1280px] flex-col gap-5 px-4 py-6 md:px-6 md:py-8">
        <section className="pixel-panel flex items-center justify-between gap-4 px-5 py-4">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.32em] text-cyan-200">ARCADE DEMO</p>
            <h1 className="mt-2 text-xl font-semibold text-white md:text-2xl">简单像素风机甲对战小游戏</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
              本地双人即时对打，支持基础移动、攻击、防御、血量消耗和一键重开，角色与场景均以程序化像素块构成。
            </p>
          </div>

          <div className="hidden h-14 w-14 shrink-0 items-center justify-center border border-cyan-300/40 bg-cyan-300/10 text-cyan-100 shadow-[0_0_24px_rgba(68,242,255,0.2)] md:flex">
            <Gamepad2 className="h-7 w-7" />
          </div>
        </section>

        <HudPanel fighters={fighters} winner={winner} />

        <div className="relative">
          <BattleStage fighters={fighters} bursts={bursts} shake={shake} clock={clock} />
          <ResultOverlay winner={winner} winnerName={winnerName} onRestart={resetMatch} />
        </div>

        <ControlsPanel />
      </div>
    </main>
  )
}
