/**
 * A tiny shared pointer store.
 *
 * Both the custom cursor and the particle canvas need the live mouse
 * position on every animation frame. Keeping it in React state would
 * re-render the whole tree ~60x per second, so it lives in a plain module
 * behind a single global listener instead.
 */
export interface Pointer {
  x: number
  y: number
}

const pointer: Pointer = {
  x: typeof window === 'undefined' ? 0 : window.innerWidth / 2,
  y: typeof window === 'undefined' ? 0 : window.innerHeight / 2,
}

let listeners = 0
let detach: (() => void) | null = null

/**
 * Starts tracking the cursor (idempotent — the listener is shared and only
 * removed once every subscriber has cleaned up). Returns an unsubscribe fn.
 */
export function subscribeToPointer(): () => void {
  if (typeof window === 'undefined') return () => {}

  if (listeners === 0) {
    const onMove = (event: MouseEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    detach = () => window.removeEventListener('mousemove', onMove)
  }

  listeners += 1
  let released = false

  return () => {
    if (released) return
    released = true
    listeners -= 1
    if (listeners === 0 && detach) {
      detach()
      detach = null
    }
  }
}

export default pointer
