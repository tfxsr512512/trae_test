import { RotateCcw, Trophy } from 'lucide-react'

import type { FighterId } from '@/utils/combat'

type ResultOverlayProps = {
  winner: FighterId | null
  winnerName: string
  onRestart: () => void
}

export function ResultOverlay({ winner, winnerName, onRestart }: ResultOverlayProps) {
  if (!winner) {
    return null
  }

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/78 backdrop-blur-sm">
      <div className="pixel-panel max-w-md px-8 py-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center border border-cyan-300/60 bg-cyan-300/10 text-cyan-100 shadow-[0_0_24px_rgba(68,242,255,0.25)]">
          <Trophy className="h-7 w-7" />
        </div>

        <p className="mt-5 font-display text-xs uppercase tracking-[0.32em] text-cyan-200">MATCH RESULT</p>
        <h2 className="mt-4 font-display text-2xl uppercase tracking-[0.22em] text-white">{winnerName} 胜利</h2>
        <p className="mt-4 text-sm leading-6 text-slate-300">
          机甲耐久归零，战斗回路终止。按下按钮立即重开，继续双人对打。
        </p>

        <button type="button" className="pixel-button mt-6 inline-flex items-center gap-2" onClick={onRestart}>
          <RotateCcw className="h-4 w-4" />
          重新开始
        </button>
      </div>
    </div>
  )
}
