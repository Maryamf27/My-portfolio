import { skillClusters } from '../../data/site'
import SectionHead from '../ui/SectionHead'
import SkillClusterCard from './skills/SkillClusterCard'

export default function Skills() {
  return (
    <section id="skills" className="relative z-2 border-t border-line bg-base px-6 pb-35">
      <div className="mx-auto max-w-[1140px]">
        <SectionHead eyebrow="SKILLS" title="Tools & Technologies I Work With" />

        {/* min(300px,100%) so the track can shrink below 300px on narrow
            phones instead of forcing the page to scroll sideways */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-8">
          {skillClusters.map((cluster) => (
            <SkillClusterCard key={cluster.title} cluster={cluster} />
          ))}
        </div>
      </div>
    </section>
  )
}
