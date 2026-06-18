import { useEffect } from 'react'

import { useGameStore } from '@/store/useGameStore'

export function useGameLoop() {
  const tick = useGameStore((state) => state.tick)

  useEffect(() => {
    let rafId = 0
    let last = performance.now()

    const loop = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.05)
      last = now
      tick(delta)
      rafId = window.requestAnimationFrame(loop)
    }

    rafId = window.requestAnimationFrame(loop)

    return () => {
      window.cancelAnimationFrame(rafId)
    }
  }, [tick])
}
