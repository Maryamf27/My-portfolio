import { useEffect, useRef, useState } from 'react'
import pointer, { subscribeToPointer } from '../../lib/pointer'
import cn from '../../lib/cn'

const INTERACTIVE = 'a, button, [role="button"], input, textarea'

/**
 * The three-layer pointer: a hard dot that tracks the mouse exactly, a ring
 * that eases behind it, and a soft emerald glow. Hidden on coarse pointers.
 *
 * Positions are written straight to the DOM inside a rAF loop — putting them
 * in state would re-render the whole page on every mouse move.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  const [enabled, setEnabled] = useState(false)

  // Only run on devices with a real, hoverable pointer.
  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setEnabled(query.matches)

    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!enabled) return

    const unsubscribe = subscribeToPointer()
    let ringX = pointer.x
    let ringY = pointer.y
    let frame = 0

    const loop = () => {
      // The ring lags behind by easing 15% of the remaining distance per frame.
      ringX += (pointer.x - ringX) * 0.15
      ringY += (pointer.y - ringY) * 0.15

      const dot = dotRef.current
      const ring = ringRef.current
      const glow = glowRef.current

      if (dot) dot.style.transform = `translate(${pointer.x}px, ${pointer.y}px) translate(-50%, -50%)`
      if (glow) glow.style.transform = `translate(${pointer.x}px, ${pointer.y}px) translate(-50%, -50%)`
      if (ring) ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`

      frame = requestAnimationFrame(loop)
    }

    frame = requestAnimationFrame(loop)

    // Delegated hover detection, so dynamically rendered links work too.
    const onOver = (event: MouseEvent) => {
      if ((event.target as Element | null)?.closest?.(INTERACTIVE)) setHovered(true)
    }
    const onOut = (event: MouseEvent) => {
      if ((event.target as Element | null)?.closest?.(INTERACTIVE)) setHovered(false)
    }

    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      unsubscribe()
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] size-1.5 rounded-full bg-brand-bright shadow-[0_0_8px_var(--color-brand-bright)]"
      />
      <div
        ref={ringRef}
        className={cn(
          'pointer-events-none fixed top-0 left-0 z-[9999] rounded-full border transition-[width,height,border-color,background-color] duration-200 ease-out',
          hovered
            ? 'size-14 border-brand-bright bg-brand/8'
            : 'size-[34px] border-brand/50',
        )}
      />
      <div
        ref={glowRef}
        className="pointer-events-none fixed top-0 left-0 z-[1] size-[600px] bg-[radial-gradient(circle,rgb(52_211_153/0.10)_0%,rgb(52_211_153/0)_70%)]"
      />
    </>
  )
}
