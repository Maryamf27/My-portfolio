import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { ReactNode } from 'react'
import useLockBodyScroll from '../../hooks/useLockBodyScroll'
import Icon from './Icon'

export interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

/**
 * Lightweight dialog rendered into a portal: closes on Escape or a backdrop
 * click, locks page scroll while open, and moves focus to the close button.
 */
export default function Modal({ open, onClose, title, children }: ModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useLockBodyScroll(open)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    closeRef.current?.focus()
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-100 flex items-center justify-center bg-[rgb(2_6_4/0.85)] p-3 backdrop-blur-sm md:p-8"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)]"
      >
        {/* the title stays on one line so the header can't eat the panel */}
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 md:px-5 md:py-4">
          <h2 className="truncate font-display text-sm font-semibold text-ink ">
            {title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-line text-muted transition-colors duration-250 hover:border-brand hover:text-brand-bright md:size-9"
          >
            <Icon name="close" className="size-4" />
          </button>
        </div>

        <div className="overflow-auto p-3 md:p-6">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
