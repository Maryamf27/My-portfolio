import type { SkillCluster } from '../../../types'
import Icon from '../../ui/Icon'
import Reveal from '../../ui/Reveal'
import cn from '../../../lib/cn'

/** Per-bubble float timings, so the field breathes instead of pulsing in sync. */
const BUBBLE_TIMINGS = [
  { delay: 0, duration: 4.2 },
  { delay: 0.5, duration: 5.1 },
  { delay: 1.1, duration: 3.8 },
  { delay: 0.2, duration: 4.8 },
  { delay: 1.4, duration: 4.1 },
  { delay: 0.8, duration: 5.4 },
  { delay: 0.3, duration: 4.6 },
]

/** A titled group of skill pills (Frontend / Backend / Database & Tools). */
export default function SkillClusterCard({ cluster }: { cluster: SkillCluster }) {
  return (
    <Reveal className="relative overflow-hidden rounded-2xl border border-line bg-panel px-[26px] pt-7 pb-[34px]">
      {/* corner glow */}
      <span className="pointer-events-none absolute -top-15 -right-15 size-40 bg-[radial-gradient(circle,rgb(52_211_153/0.10),transparent_70%)]" />

      <div className="relative z-1 mb-[26px] flex items-center gap-3.5">
        <div className="flex size-[42px] shrink-0 items-center justify-center rounded-[10px] border border-brand/25 bg-brand/8 text-brand-bright">
          <Icon name={cluster.icon} className="size-5" />
        </div>
        <div>
          <h3 className="font-display text-[1.05rem] font-semibold text-ink">{cluster.title}</h3>
          <p className="mt-0.5 font-mono text-[11px] text-muted">{cluster.subtitle}</p>
        </div>
      </div>

      <div className="relative z-1 flex flex-wrap gap-x-2.5 gap-y-3">
        {cluster.items.map((item, index) => {
          const timing = BUBBLE_TIMINGS[index % BUBBLE_TIMINGS.length]

          return (
            <span
              key={item}
              style={{
                animationDelay: `${timing.delay}s`,
                animationDuration: `${timing.duration}s`,
              }}
              className={cn(
                'inline-block rounded-full border border-line bg-white/3 px-4 py-2 font-sans text-[13px] font-semibold text-ink',
                'transition-[border-color,color,background-color,box-shadow,transform] duration-250',
                'hover:-translate-y-[3px] hover:border-brand hover:bg-brand/8 hover:text-brand-bright hover:shadow-[0_8px_20px_-8px_rgb(52_211_153/0.5)] hover:[animation-play-state:paused]',
                index % 2 === 0 ? 'animate-bubble' : 'animate-bubble-alt',
              )}
            >
              {item}
            </span>
          )
        })}
      </div>
    </Reveal>
  )
}
