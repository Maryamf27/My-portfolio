import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react'
import cn from '../../lib/cn'
import scrollToSection, { isHashLink } from '../../lib/scrollToSection'

export type ButtonVariant = 'primary' | 'ghost'
export type ButtonSize = 'md' | 'sm'

export interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

const base =
  'inline-flex items-center gap-2.5 rounded-[10px] font-sans font-bold no-underline transition-[transform,box-shadow,background-color,border-color] duration-250 ease-out'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-[#04120c] hover:-translate-y-[3px] hover:bg-brand-bright hover:shadow-[0_12px_30px_-8px_rgb(52_211_153/0.55)]',
  ghost:
    'border border-line bg-transparent text-ink hover:-translate-y-[3px] hover:border-brand hover:bg-brand/6',
}

const sizes: Record<ButtonSize, string> = {
  md: 'px-8 py-[15px] text-[0.95rem] [&_svg]:size-4',
  sm: 'rounded-lg px-5 py-2.5 text-[0.85rem] [&_svg]:size-[15px]',
}

/**
 * Anchor-based CTA button — the original `.btn` in its two flavours.
 * In-page links (`#projects`) are intercepted so they glide instead of jump.
 */
export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  onClick,
  ...rest
}: ButtonProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || !isHashLink(href)) return

    event.preventDefault()
    scrollToSection(href.slice(1))
  }

  return (
    <a
      href={href}
      onClick={handleClick}
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </a>
  )
}
