import { useEffect } from 'react'

import { useGameStore } from '@/store/useGameStore'
import { KEY_BINDINGS } from '@/utils/combat'

export function useKeyboardControls() {
  const pressKey = useGameStore((state) => state.pressKey)
  const releaseKey = useGameStore((state) => state.releaseKey)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase()

      if (!KEY_BINDINGS[key]) {
        return
      }

      event.preventDefault()
      pressKey(key)
    }

    const onKeyUp = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase()

      if (!KEY_BINDINGS[key]) {
        return
      }

      event.preventDefault()
      releaseKey(key)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [pressKey, releaseKey])
}
