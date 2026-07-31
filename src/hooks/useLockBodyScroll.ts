import { useEffect } from 'react'

/** Freezes page scrolling while a modal-ish surface (the mobile nav) is open. */
export default function useLockBodyScroll(locked: boolean): void {
  useEffect(() => {
    if (!locked) return

    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previous
    }
  }, [locked])
}
