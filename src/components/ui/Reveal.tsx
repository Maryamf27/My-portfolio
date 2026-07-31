import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import useInView from '../../hooks/useInView'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'
import cn from '../../lib/cn'

export interface RevealProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  className?: string
  /** Stagger, in ms, applied to the transition. */
  delay?: number
  /** Rendered element — defaults to a plain div. */
  as?: ElementType
}

/**
 * Fades + lifts its children into place the first time they scroll into
 * view. Replaces the original `.reveal` / `.in-view` class pair. Any extra
 * props (onClick, role, …) pass straight through to the rendered element.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
  style,
  ...rest
}: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const reducedMotion = usePrefersReducedMotion()

  // Reduced motion keeps the content visible from the start rather than
  // sliding it in; the observer still runs for anything else that needs it.
  const settled = inView || reducedMotion

  return (
    <Tag
      ref={ref}
      style={reducedMotion ? style : { transitionDelay: `${delay}ms`, ...style }}
      className={cn(
        !reducedMotion && 'transition-[opacity,transform] duration-700 ease-out',
        settled ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
