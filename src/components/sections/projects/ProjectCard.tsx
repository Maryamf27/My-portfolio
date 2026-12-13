import type { Project } from '../../../types'
import Icon from '../../ui/Icon'
import Reveal from '../../ui/Reveal'
import ShotFrame from '../../ui/ShotFrame'
import cn from '../../../lib/cn'

const linkBase =
  'inline-flex w-fit items-center gap-2 rounded-[9px] border px-[22px] py-3 font-sans text-[0.9rem] font-bold no-underline transition-all duration-250 hover:-translate-y-0.5 hover:border-brand hover:bg-brand/6 hover:text-brand-bright [&_svg]:size-4'

/**
 * Split card: copy on the left, screenshot panel on the right. Featured
 * projects additionally get the starred pill above the title.
 */
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Reveal className="group mb-8 grid overflow-hidden rounded-2xl border border-line bg-panel transition-[border-color,box-shadow] duration-300 hover:border-brand-deep hover:shadow-[0_30px_70px_-40px_rgb(52_211_153/0.25)] min-[900px]:grid-cols-[1.1fr_0.9fr]">
      {/* --- copy --- */}
      <div className="flex flex-col justify-center p-8 min-[900px]:p-11">
        {project.featured && (
          <span className="mb-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-brand/25 bg-brand/8 px-3 py-1.5 font-mono text-[11px] tracking-widest text-brand">
            ★ FEATURED PROJECT
          </span>
        )}

        <h3 className="mb-3.5 font-display text-[1.7rem] font-bold text-ink">{project.title}</h3>

        <ul className="list-arrow mb-6 flex flex-col gap-2.5">
          {project.description.map((line) => (
            <li key={line} className="text-[0.95rem] leading-relaxed text-muted">
              {line}
            </li>
          ))}
        </ul>

        <div className="mb-6.5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-line bg-white/2 px-3 py-1.25 font-mono text-[11.5px] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links are omitted entirely for undeployed builds and private repos. */}
        <div className="flex flex-wrap gap-3">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(linkBase, 'border-brand bg-brand/8 text-brand-bright')}
            >
              <Icon name="external" />
              Visit Live Site
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(linkBase, 'border-line text-ink')}
            >
              <Icon name="github" />
              GitHub
            </a>
          )}
        </div>
      </div>

      {/* --- screenshot: fills the panel edge to edge when one exists --- */}
      <div
        className={cn(
          'relative overflow-hidden border-line bg-base bg-[radial-gradient(circle_at_30%_20%,rgb(52_211_153/0.10),transparent_60%)] max-[900px]:border-t min-[900px]:border-l',
          project.shot
            ? 'min-h-60 min-[900px]:min-h-0'
            : 'flex items-center justify-center p-10',
        )}
      >
        {project.shot ? (
          /* inset-3 leaves a little breathing room around the shot; the
             wrapper is absolute so it adopts the row height set by the copy
             column, and clips the image as it scales on hover */
          <div className="absolute inset-3 md:top-0 lg:top-20 sm:top-0 overflow-hidden rounded-lg">
            <img
              src={project.shot}
              alt={project.shotAlt}
              loading="lazy"
              className=" object-fill  transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        ) : (
          <ShotFrame alt={project.shotAlt} className="w-full" />
        )}
      </div>
    </Reveal>
  )
}
