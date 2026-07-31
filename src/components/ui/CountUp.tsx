import useCountUp from '../../hooks/useCountUp'
import useInView from '../../hooks/useInView'
import cn from '../../lib/cn'

/** Splits "10+" into the number to count to and any trailing characters. */
const NUMERIC = /^(\d+)(.*)$/

export interface CountUpProps {
  /** Display value such as "2", "5+" or "10+". */
  value: string
  className?: string
  duration?: number
}

/**
 * Counts up from zero the first time it scrolls into view. Any non-numeric
 * suffix (the "+") is preserved, and values that aren't numbers at all are
 * rendered as-is.
 */
export default function CountUp({ value, className, duration }: CountUpProps) {
  const [ref, inView] = useInView<HTMLSpanElement>({ threshold: 0.4 })
  const match = NUMERIC.exec(value.trim())
  const target = match ? Number(match[1]) : 0
  const count = useCountUp(target, inView && match !== null, duration)

  return (
    /* tabular-nums keeps the digits from jittering as the count climbs */
    <span ref={ref} className={cn('tabular-nums', className)}>
      {match ? `${count}${match[2]}` : value}
    </span>
  )
}
