import { profile, typewriterRoles } from '../../data/site'
import useTypewriter from '../../hooks/useTypewriter'
import HeroSymbols from '../effects/HeroSymbols'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import ProfilePhoto from '../ui/ProfilePhoto'
import SocialRail from '../ui/SocialRail'

export default function Hero() {
  const role = useTypewriter(typewriterRoles)

  return (
    <section
      id="hero"
      className="relative z-2 flex min-h-screen flex-col items-center justify-center px-6 pt-25 pb-16"
    >
      <HeroSymbols />

      <div className="grid w-full max-w-[1180px] items-center gap-10 justify-items-center text-center min-[900px]:grid-cols-[1.1fr_0.9fr] min-[900px]:justify-items-stretch min-[900px]:text-left">
        {/* --- copy --- */}
        <div className="flex flex-col items-center min-[900px]:items-start">
          <div className="mb-10 inline-flex animate-fade-up items-center gap-2 rounded-full border border-brand/25 bg-brand/6 px-4 py-[7px] font-mono text-xs tracking-[0.08em] text-brand">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-brand" />
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <h1 className="animate-fade-up bg-gradient-to-b from-brand-bright via-brand via-55% to-brand-deep bg-clip-text font-display text-[clamp(2.6rem,7vw,5.2rem)] leading-[1.02] font-bold tracking-[-0.02em] text-transparent [animation-delay:0.15s]">
            {profile.name}
          </h1>

          <p
            className="mt-[18px] min-h-[1.6em] animate-fade-up font-mono text-[clamp(0.95rem,2vw,1.15rem)] text-brand-bright [animation-delay:0.25s]"
            aria-live="polite"
          >
            {role}
            <span className="ml-0.5 inline-block w-0.5 animate-blink self-stretch bg-brand-bright">
              &nbsp;
            </span>
          </p>

          <p className="mt-[26px] max-w-[560px] animate-fade-up text-[1.05rem] leading-[1.7] text-muted [animation-delay:0.35s]">
            I design and build{' '}
            <strong className="font-semibold text-ink">full-stack web applications</strong> — from
            database schema to pixel-perfect interface — using MongoDB, Express, React &amp;
            Node.js.
          </p>

          <div className="mt-11 flex animate-fade-up flex-wrap justify-center gap-[18px] [animation-delay:0.45s] min-[900px]:justify-start">
            <Button href="#projects">View My Work →</Button>
            <Button href="#contact" variant="ghost">
              Get In Touch
            </Button>
            <Button href={profile.resumeUrl} variant="ghost" download>
              <Icon name="download" className="size-4" />
              Download Resume
            </Button>
          </div>

          <SocialRail className="mt-13 animate-fade-up [animation-delay:0.55s]" />
        </div>

        {/* --- portrait --- */}
        <div className="order-first flex items-center justify-center min-[900px]:order-none">
          <ProfilePhoto />
        </div>
      </div>

      <div className="absolute bottom-9 left-1/2 flex -translate-x-1/2 animate-fade-up flex-col items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-dim [animation-delay:0.7s]">
        <span>SCROLL</span>
        <span className="h-9 w-px animate-scroll-move bg-gradient-to-b from-brand to-transparent" />
      </div>
    </section>
  )
}
