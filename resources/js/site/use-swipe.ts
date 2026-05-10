import { useRef, type TouchEvent } from 'react'

const THRESHOLD = 50

export function useSwipe(
  onPrev: () => void,
  onNext: () => void,
  setPaused?: (p: boolean) => void,
) {
  const startX = useRef<number | null>(null)
  const startY = useRef<number | null>(null)

  return {
    onTouchStart: (e: TouchEvent) => {
      startX.current = e.touches[0].clientX
      startY.current = e.touches[0].clientY
      setPaused?.(true)
    },
    onTouchEnd: (e: TouchEvent) => {
      if (startX.current == null || startY.current == null) {
        setPaused?.(false)
        return
      }
      const dx = e.changedTouches[0].clientX - startX.current
      const dy = e.changedTouches[0].clientY - startY.current
      startX.current = startY.current = null
      setPaused?.(false)
      if (Math.abs(dx) < THRESHOLD || Math.abs(dx) < Math.abs(dy)) return
      if (dx < 0) onNext()
      else onPrev()
    },
    onTouchCancel: () => {
      startX.current = startY.current = null
      setPaused?.(false)
    },
  }
}
