import { profile, socials } from '../../data/site'
import Icon from '../ui/Icon'
import type { IconName } from '../../types'

const links: { href: string; label: string; icon: IconName }[] = [
  { href: socials.github, label: 'GitHub', icon: 'github' },
  { href: socials.linkedin, label: 'LinkedIn', icon: 'linkedin' },
  { href: socials.email, label: 'Email', icon: 'mail' },
]

export default function Footer() {
  return (
    <footer className="relative z-2 border-t border-line bg-base px-6 py-7">
      <div className="mx-auto max-w-[1140px]">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={link.label}
                className="flex size-9 items-center justify-center rounded-full border border-line text-muted no-underline transition-all duration-250 hover:-translate-y-[3px] hover:border-brand hover:text-brand-bright hover:shadow-[0_6px_16px_-4px_rgb(52_211_153/0.35)]"
              >
                <Icon name={link.icon} className="size-[15px]" />
              </a>
            ))}
          </div>

          <p className="font-mono text-xs tracking-[0.04em] text-dim">
            © {new Date().getFullYear()} <span className="text-brand">{profile.name}</span> — All
            Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
