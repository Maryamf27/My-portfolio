import { socials } from '../../data/site'
import type { IconName } from '../../types'
import Icon from './Icon'
import cn from '../../lib/cn'

const links: { href: string; label: string; icon: IconName }[] = [
  { href: socials.github, label: 'GitHub', icon: 'github' },
  { href: socials.linkedin, label: 'LinkedIn', icon: 'linkedin' },
  { href: socials.email, label: 'Email', icon: 'mailSimple' },
]

/** The row of circular social icons under the hero copy. */
export default function SocialRail({ className }: { className?: string }) {
  return (
    <div className={cn('flex gap-5.5', className)}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          aria-label={link.label}
          target={link.href.startsWith('mailto:') || link.href === '#' ? undefined : '_blank'}
          rel="noopener noreferrer"
          className="flex size-10.5 items-center justify-center rounded-full border border-line text-muted no-underline transition-all duration-250 hover:-translate-y-1 hover:border-brand hover:text-brand-bright hover:shadow-[0_8px_20px_-6px_rgb(52_211_153/0.4)]"
        >
          <Icon name={link.icon} className="size-4.5" />
        </a>
      ))}
    </div>
  )
}
