import cn from '../../lib/cn'
import Icon from './Icon'

export interface ShotFrameProps {
  alt: string
  className?: string
}

/**
 * Placeholder "mock window" shown where a project screenshot hasn't been
 * supplied yet — traffic-light chrome plus a labelled body, so the layout
 * never collapses into a broken-image icon.
 */
export default function ShotFrame({ alt, className }: ShotFrameProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-line bg-panel shadow-[0_20px_50px_-20px_rgb(0_0_0/0.7)]',
        className,
      )}
    >
      <div className="flex gap-1.5 border-b border-line px-3.5 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
      </div>
      <div className="flex aspect-video flex-col items-center justify-center gap-3 bg-base/60 px-6 text-center">
        <Icon name="image" className="size-7 text-brand/60" />
        <p className="font-mono text-[11px] leading-relaxed tracking-[0.06em] text-dim">{alt}</p>
      </div>
    </div>
  )
}
