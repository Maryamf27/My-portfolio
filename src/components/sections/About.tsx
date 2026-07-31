import { about, profile } from '../../data/site'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import RichText from '../ui/RichText'
import SectionHead from '../ui/SectionHead'
import CodeCard from './about/CodeCard'
import EducationCard from './about/EducationCard'

export default function About() {
  return (
    <section
      id="about"
      className="relative z-2 border-t border-line bg-gradient-to-b from-base to-soft px-6 pt-30 pb-35"
    >
      <div className="mx-auto max-w-[1140px]">
        <SectionHead eyebrow="ABOUT" title="The Developer Behind the Code" />

        <div className="grid items-start gap-16 min-[900px]:grid-cols-2 min-[900px]:gap-14">
          {/* min-w-0: grid items default to min-width:auto, which would let the
              code block's wide content stretch the track and force the whole
              page to scroll horizontally on phones. */}
          <Reveal className="min-w-0">
            <CodeCard />
          </Reveal>

          <Reveal className="flex min-w-0 flex-col gap-[30px]">
            <div>
              <div className="font-display text-[1.4rem] font-bold text-ink">{about.greeting}</div>
              <p className="mt-4 text-base leading-[1.8] text-muted">
                <RichText text={about.intro} />
              </p>
            </div>

            <EducationCard education={about.education} />

            <div className="flex flex-wrap gap-4 max-[900px]:justify-center">
              <Button href="#contact" size="sm">
                Let&apos;s Connect →
              </Button>
              <Button href={profile.resumeUrl} variant="ghost" size="sm" download>
                <Icon name="download" className="size-[15px]" />
                Download Resume
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
