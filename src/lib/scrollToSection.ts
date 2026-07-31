/** Height of the fixed top bar, so targets aren't hidden underneath it. */
const HEADER_OFFSET = 90

/** Length of the scroll animation, in ms. */
const DURATION = 750

/**
 * Shorter, calmer travel for visitors who prefer reduced motion. The
 * animation is kept rather than skipped because an instant jump between
 * sections was reported as feeling broken.
 */
const REDUCED_DURATION = 300

let activeFrame = 0

/** Standard ease-in-out curve — slow start, quick middle, soft landing. */
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function stopAnimation(): void {
  if (activeFrame) {
    cancelAnimationFrame(activeFrame)
    activeFrame = 0
  }
}

/**
 * Smoothly scrolls a section into view and syncs the URL hash.
 *
 * This runs its own requestAnimationFrame tween rather than relying on
 * `behavior: 'smooth'`, which several browsers complete instantly. Any
 * manual scroll input cancels the animation so the page never fights the
 * user. Visitors who prefer reduced motion get an immediate jump.
 */
export default function scrollToSection(id: string): void {
  const target = document.getElementById(id)
  if (!target) return

  // The first section sits flush with the top, so it needs no offset.
  const raw =
    id === 'hero' ? 0 : target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  const destination = Math.max(0, Math.min(raw, maxScroll))

  const hash = id === 'hero' ? window.location.pathname : `#${id}`
  window.history.replaceState(null, '', hash)

  stopAnimation()

  const start = window.scrollY
  const distance = destination - start

  if (Math.abs(distance) < 2) {
    window.scrollTo(0, destination)
    return
  }

  const duration = prefersReducedMotion() ? REDUCED_DURATION : DURATION
  const startedAt = performance.now()

  const cancel = () => {
    stopAnimation()
    window.removeEventListener('wheel', cancel)
    window.removeEventListener('touchstart', cancel)
    window.removeEventListener('keydown', cancel)
  }

  window.addEventListener('wheel', cancel, { passive: true, once: true })
  window.addEventListener('touchstart', cancel, { passive: true, once: true })
  window.addEventListener('keydown', cancel, { once: true })

  const step = (now: number) => {
    const progress = Math.min((now - startedAt) / duration, 1)
    window.scrollTo(0, start + distance * easeInOutCubic(progress))

    if (progress < 1) {
      activeFrame = requestAnimationFrame(step)
    } else {
      cancel()
    }
  }

  activeFrame = requestAnimationFrame(step)
}

/** True for in-page links like `#projects`. */
export function isHashLink(href: string): boolean {
  return href.startsWith('#') && href.length > 1
}
