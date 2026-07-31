import { useEffect, useState } from 'react'

/**
 * Gentle ease-out. Deliberately mild rather than cubic: these targets are
 * small (2, 5, 10), and a steep curve would land almost all the increments
 * in the first fraction of a second, which reads as an instant jump instead
 * of a count.
 */
function easeOutQuad(t: number): number {
  return 1 - (1 - t) * (1 - t)
}

/**
 * Counts from 0 up to `target` once `active` flips true, driven by
 * requestAnimationFrame so it stays smooth and stops cleanly on unmount.
 */
export default function useCountUp(target: number, active: boolean, duration = 2400): number {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return

    let frame = 0
    const startedAt = performance.now()

    const step = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1)
      setValue(Math.round(easeOutQuad(progress) * target))
      if (progress < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [active, target, duration])

  return value
}
