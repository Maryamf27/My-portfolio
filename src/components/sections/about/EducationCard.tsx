import type { Education } from '../../../types'
import Icon from '../../ui/Icon'

/** Boxed education entry sitting under the about intro. */
export default function EducationCard({ education }: { education: Education }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-line bg-panel p-[22px]">
      <div className="flex size-[42px] shrink-0 items-center justify-center rounded-[10px] border border-brand-deep bg-brand/8 text-brand">
        <Icon name="cap" className="size-5" />
      </div>

      <div>
        <div className="mb-1.5 font-mono text-[11px] tracking-[0.08em] text-muted">EDUCATION</div>
        <div className="font-display text-[1.05rem] font-semibold text-ink">
          {education.degree}
        </div>
        <div className="mt-1 text-[0.9rem] text-muted">{education.school}</div>
        <span className="mt-2 block font-mono text-[11.5px] text-brand">{education.period}</span>
      </div>
    </div>
  )
}
