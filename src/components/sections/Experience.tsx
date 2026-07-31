import { experience } from '../../data/site'
import SectionHead from '../ui/SectionHead'
import TimelineItem from './experience/TimelineItem'

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative z-2 bg-gradient-to-b from-soft to-base px-6 pb-35"
    >
      <div className="mx-auto max-w-[1140px]">
        <SectionHead eyebrow="EXPERIENCE" title="Work Experience" />

        <div className="relative mx-auto max-w-[800px] pl-[34px]">
          {/* the vertical rail */}
          <span className="absolute top-1.5 bottom-1.5 left-1.5 w-px bg-gradient-to-b from-brand-deep to-line" />

          {experience.map((entry) => (
            <TimelineItem key={`${entry.company}-${entry.date}`} entry={entry} />
          ))}
        </div>
      </div>
    </section>
  )
}
