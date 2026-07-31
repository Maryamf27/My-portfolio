import { contact, profile, socials } from '../../../data/site'
import type { IconName } from '../../../types'
import Icon from '../../ui/Icon'
import RichText from '../../ui/RichText'

interface Detail {
  icon: IconName
  label: string
  value: string
  href?: string
}

const socialButtons: { href: string; label: string; icon: IconName }[] = [
  { href: socials.github, label: 'GitHub', icon: 'github' },
  { href: socials.linkedin, label: 'LinkedIn', icon: 'linkedin' },
  { href: socials.email, label: 'Email', icon: 'mail' },
]

/* The same hover treatment applies to all three rows, linked or not, so the
   block reads as one consistent set rather than one live row plus two dead ones. */
const itemClass =
  'group mb-4 flex items-start gap-[18px] rounded-2xl border border-line bg-panel px-[22px] py-5 no-underline transition-[border-color,transform,box-shadow] duration-250 hover:translate-x-1.5 hover:border-brand hover:shadow-[0_8px_30px_-12px_rgb(52_211_153/0.3)]'

/** Left column of the contact section: intro, contact rows, social buttons. */
export default function ContactDetails() {
  const details: Detail[] = [
    { icon: 'mail', label: 'EMAIL', value: profile.email, href: socials.email },
    { icon: 'pin', label: 'LOCATION', value: profile.location },
    { icon: 'clock', label: 'AVAILABILITY', value: profile.availability },
  ]

  return (
    <div>
      <p className="mb-10 text-[1.05rem] leading-[1.75] text-muted">
        <RichText text={contact.intro} />
      </p>

      {details.map((detail) => {
        const body = (
          <>
            <div className="flex size-11 shrink-0 items-center justify-center rounded-[10px] border border-brand/25 bg-brand/8 text-brand-bright transition-[background-color,border-color] duration-250 group-hover:border-brand group-hover:bg-brand/14">
              <Icon name={detail.icon} className="size-5" />
            </div>
            <div>
              <div className="mb-1 font-mono text-[11px] tracking-[0.1em] text-dim">
                {detail.label}
              </div>
              <div className="text-[0.95rem] font-semibold text-ink">{detail.value}</div>
            </div>
          </>
        )

        return detail.href ? (
          <a key={detail.label} href={detail.href} className={itemClass}>
            {body}
          </a>
        ) : (
          <div key={detail.label} className={itemClass}>
            {body}
          </div>
        )
      })}

      <div className="mt-8 flex flex-wrap gap-3.5">
        {socialButtons.map((button) => (
          <a
            key={button.label}
            href={button.href}
            target={button.href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-[10px] border border-line bg-panel px-[18px] py-2.5 font-mono text-xs text-muted no-underline transition-all duration-250 hover:-translate-y-[3px] hover:border-brand hover:bg-brand/6 hover:text-brand-bright"
          >
            <Icon name={button.icon} className="size-4 shrink-0" />
            {button.label}
          </a>
        ))}
      </div>
    </div>
  )
}
