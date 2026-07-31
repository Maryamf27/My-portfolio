import type { ExperienceEntry } from '../../../types'
import Reveal from '../../ui/Reveal'

/** One role on the vertical timeline: dot, dates, role, company, bullets. */
export default function TimelineItem({ entry }: { entry: ExperienceEntry }) {
  return (
    <Reveal className="relative pb-11 last:pb-0">
      {/* marker: glowing core, a soft pulsing mid-glow and an expanding ping.
          -left-10 puts the 24px core dead centre on the rail, which sits
          28px to the left of the item's content box. */}
      <span className="absolute top-0.5 -left-10 flex items-center justify-center">
        <span className="relative z-10 flex items-center justify-center">
          <span className="absolute inline-flex size-10 animate-ping rounded-full bg-brand/40 blur-md" />
          <span className="absolute inline-flex size-7 animate-pulse rounded-full bg-brand/30 blur-sm" />
          <span className="relative flex size-6 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-deep shadow-[0_0_18px_rgb(52_211_153/0.7)] ring-2 ring-brand-bright/30">
            <span className="size-2 rounded-full bg-white shadow-[0_0_6px_rgb(255_255_255/0.9)]" />
          </span>
        </span>
      </span>

      <span className="mb-1.5 block font-mono text-[11.5px] tracking-[0.05em] text-brand">
        {entry.date}
      </span>
      <h3 className="font-display text-[1.15rem] font-semibold text-ink">{entry.role}</h3>
      <p className="mt-0.5 mb-3 text-[0.9rem] text-muted">{entry.company}</p>

      <ul className="list-arrow flex flex-col gap-2">
        {entry.points.map((point) => (
          <li key={point} className="text-[0.94rem] leading-relaxed text-muted">
            {point}
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
