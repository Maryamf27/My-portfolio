import { useMemo, useState } from 'react'
import type { MouseEvent } from 'react'
import { navSections, profile } from '../../data/site'
import useScrollSpy from '../../hooks/useScrollSpy'
import useScrolled from '../../hooks/useScrolled'
import useLockBodyScroll from '../../hooks/useLockBodyScroll'
import cn from '../../lib/cn'
import scrollToSection from '../../lib/scrollToSection'
import Icon from '../ui/Icon'

interface NavLinksProps {
  activeId: string
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, id: string) => void
  className?: string
  linkClassName?: string
}

/** The link list itself, shared by the desktop row and the mobile drawer. */
function NavLinks({ activeId, onNavigate, className, linkClassName }: NavLinksProps) {
  return (
    <ul className={cn('list-none', className)}>
      {navSections.map((section) => {
        const isActive = activeId === section.id

        return (
          <li key={section.id}>
            <a
              href={section.href}
              onClick={(event) => onNavigate(event, section.id)}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'group relative block px-0.5 py-1.5 font-mono tracking-[0.06em] no-underline transition-colors duration-250',
                isActive ? 'text-brand-bright' : 'text-muted hover:text-ink',
                linkClassName,
              )}
            >
              {section.label}
              <span
                className={cn(
                  'absolute bottom-0 left-0 h-px bg-brand shadow-[0_0_6px_var(--color-brand)] transition-[width] duration-250 ease-out group-hover:w-full',
                  isActive ? 'w-full' : 'w-0',
                )}
              />
            </a>
          </li>
        )
      })}
    </ul>
  )
}

/**
 * Fixed navigation. On desktop it's an inline link row with an animated
 * underline; below 860px it collapses into an off-canvas drawer.
 *
 * It stays transparent over the hero and fades into a blurred, solid bar
 * once the page scrolls, so section content never shows through it.
 */
export default function TopBar() {
  const [open, setOpen] = useState(false)
  const sectionIds = useMemo(() => navSections.map((section) => section.id), [])
  const activeId = useScrollSpy(sectionIds)
  const scrolled = useScrolled()

  useLockBodyScroll(open)

  const firstName = profile.name.split(' ')[0]

  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    setOpen(false)
    scrollToSection(id)
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-70 flex items-center justify-between border-b px-5 py-[18px] font-mono transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 md:px-10 md:py-6',
          scrolled || open
            ? 'border-line bg-base/85 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.8)] backdrop-blur-lg'
            : 'border-transparent bg-transparent',
        )}
      >
        <a
          href="#hero"
          onClick={(event) => handleNavigate(event, 'hero')}
          /* z-70 keeps the mark above the drawer panel, which is z-60 */
          className="relative z-70 flex items-center gap-2 text-sm tracking-[0.06em] text-ink no-underline"
        >
          <span className="text-brand">&lt;</span>
          {firstName}
          <span className="text-brand">/&gt;</span>
        </a>

        {/* desktop row */}
        <nav aria-label="Primary" className="max-[860px]:hidden">
          <NavLinks
            activeId={activeId}
            onNavigate={handleNavigate}
            className="flex items-center gap-9"
            linkClassName="text-[12.5px]"
          />
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          /* sits above the drawer so the close control is always reachable */
          className="relative z-70 hidden size-9 items-center justify-center rounded-lg border border-line bg-white/2 text-ink max-[860px]:flex"
        >
          <Icon name={open ? 'close' : 'menu'} className="size-[18px]" />
        </button>
      </header>

      {/*
        Mobile drawer.

        The outer wrapper is pinned to the viewport and clips its contents, so
        the closed panel — parked at translate-x-full, i.e. just off the right
        edge — can't extend the page's scrollable width. Without this clipper
        the off-screen panel produced a horizontal scrollbar on phones, which
        `overflow-x: hidden` on <html> does not prevent for fixed elements.
      */}
      <div
        className="pointer-events-none fixed inset-0 z-55 hidden overflow-hidden max-[860px]:block"
        aria-hidden={!open}
      >
        {/* scrim */}
        <div
          onClick={() => setOpen(false)}
          className={cn(
            'absolute inset-0 bg-[rgb(2_6_4/0.6)] backdrop-blur-[2px] transition-opacity duration-300',
            open ? 'pointer-events-auto opacity-100' : 'opacity-0',
          )}
        />

        {/* panel */}
        <nav
          id="primary-navigation"
          aria-label="Primary"
          className={cn(
            'absolute top-0 right-0 z-60 h-full w-[min(280px,78vw)] border-l border-line bg-panel p-10 transition-transform duration-350 ease-out',
            open ? 'pointer-events-auto translate-x-0' : 'translate-x-full',
          )}
        >
          <NavLinks
            activeId={activeId}
            onNavigate={handleNavigate}
            className="flex h-full flex-col items-start justify-center gap-7"
            linkClassName="text-sm"
          />
        </nav>
      </div>
    </>
  )
}
