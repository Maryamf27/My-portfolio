import { useEffect, useState } from 'react'

/**
 * Watches the given section ids and returns whichever one currently owns the
 * viewport, so the top bar can highlight the matching nav link.
 *
 * @param ids section element ids, in document order
 * @param rootMargin the band of the viewport that counts as "active"
 */
export default function useScrollSpy(
  ids: string[],
  rootMargin = '-40% 0px -55% 0px',
): string {
  const [activeId, setActiveId] = useState(ids[0])

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin, threshold: 0 },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids, rootMargin])

  return activeId
}
