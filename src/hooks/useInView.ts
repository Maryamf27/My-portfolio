import { useEffect, useRef, useState } from 'react'

interface UseInViewOptions {
  threshold?: number
  rootMargin?: string
}

/**
 * Fires once when the element scrolls into view.
 *
 * This reports visibility only — it deliberately does NOT short-circuit for
 * `prefers-reduced-motion`. Callers that animate (see Reveal) opt out of the
 * animation themselves; returning `true` up front here would also fire
 * scroll-triggered logic like the stat counters before they're ever seen.
 *
 * @returns a ref to attach to the element, and whether it has entered view
 */
export default function useInView<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.15,
  rootMargin = '0px',
}: UseInViewOptions = {}): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return [ref, inView]
}
