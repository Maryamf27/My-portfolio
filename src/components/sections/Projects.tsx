import { projects } from '../../data/site'
import SectionHead from '../ui/SectionHead'
import ProjectCard from './projects/ProjectCard'

export default function Projects() {
  return (
    <section id="projects" className="relative z-2 bg-soft px-6 pb-35">
      <div className="mx-auto max-w-285">
        <SectionHead eyebrow="PROJECTS" title="Things I've Built" />

        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  )
}
