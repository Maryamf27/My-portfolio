import { useState } from 'react'
import type { MouseEvent } from 'react'
import type { Certificate } from '../../../types'
import Icon from '../../ui/Icon'
import Modal from '../../ui/Modal'
import Reveal from '../../ui/Reveal'

function VerifiedBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-brand/40 bg-base/85 px-2.5 py-1 font-mono text-[10px] tracking-widest text-brand-bright backdrop-blur-sm ${className}`}
    >
      <Icon name="check" className="size-3.5" />
      VERIFIED
    </span>
  )
}

function SkillChips({ skills }: { skills: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill}
          className="rounded-md border border-line bg-white/2 px-2.5 py-1 font-mono text-[11px] text-muted"
        >
          {skill}
        </span>
      ))}
    </div>
  )
}

/**
 * Certificate tile: cropped preview up top with a VERIFIED badge, then the
 * award details. Clicking anywhere on the card opens the full scan alongside
 * a summary; the "View" button is the keyboard-accessible entry point.
 */
export default function CertificateCard({ certificate }: { certificate: Certificate }) {
  const [open, setOpen] = useState(false)

  // Let the credential link do its own thing without also opening the modal.
  const stop = (event: MouseEvent) => event.stopPropagation()

  return (
    <>
      <Reveal
        className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-panel transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-brand-deep hover:shadow-[0_24px_50px_-30px_rgb(52_211_153/0.25)]"
        onClick={() => setOpen(true)}
      >
        {/* preview */}
        <div className="relative h-44 w-full overflow-hidden border-b border-line bg-base">
          <img
            src={certificate.shot}
            alt={certificate.shotAlt}
            loading="lazy"
            className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {certificate.verified && <VerifiedBadge className="absolute top-3 right-3" />}
        </div>

        {/* details */}
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-[1.15rem] font-bold text-ink">{certificate.title}</h3>
          <p className="mt-1 text-[0.95rem] font-semibold text-brand">{certificate.issuer}</p>

          <p className="mt-2 flex items-center gap-2 font-mono text-[11.5px] text-muted">
            <Icon name="calendar" className="size-3.5 shrink-0" />
            {certificate.date}
          </p>

          <p className="mt-3.5 text-[0.92rem] leading-relaxed text-muted">{certificate.intro}</p>

          <div className="mt-4">
            <SkillChips skills={certificate.skills} />
          </div>

          {/* footer pinned to the bottom so cards line up */}
          <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-4 max-[420px]:flex-col max-[420px]:items-start">
            {certificate.credentialUrl ? (
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={stop}
                className="inline-flex items-center gap-1.5 text-[0.85rem] font-bold text-brand-bright no-underline transition-colors duration-250 hover:text-brand"
              >
                View Credential
                <Icon name="external" className="size-3.5" />
              </a>
            ) : (
              <span className="text-[0.85rem] text-dim">Credential link coming soon</span>
            )}

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={`View the ${certificate.title} certificate`}
              className="inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-muted transition-colors duration-250 group-hover:text-brand-bright"
            >
              <Icon name="expand" className="size-3.5" />
              View
            </button>
          </div>
        </div>
      </Reveal>

      <Modal open={open} onClose={() => setOpen(false)} title={certificate.title}>
        {/* The frame hugs the scan (w-fit) instead of letterboxing it. The cap
            is kept low on phones so the panel doesn't turn into a long scroll,
            and opens up on larger screens where there's room. */}
        <div className="mx-auto w-fit max-w-full rounded-xl border border-line bg-base p-1.5 md:p-2">
          <img
            src={certificate.shot}
            alt={certificate.shotAlt}
            className="block max-h-[34vh] w-auto max-w-full rounded-lg object-contain sm:max-h-[50vh] md:max-h-[72vh]"
          />
        </div>

        <div className="mt-4 md:mt-6">
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
            <h3 className="font-display text-[1.1rem] font-bold text-ink md:text-[1.35rem]">
              {certificate.title}
            </h3>
            {certificate.verified && <VerifiedBadge className="shrink-0 md:mt-1" />}
          </div>

          <p className="mt-1.5 text-[0.95rem] font-semibold text-brand ">
            {certificate.issuer}
          </p>

          <p className="mt-2 flex items-center gap-2 font-mono text-[11px] text-muted md:text-xs">
            <Icon name="calendar" className="size-3.5 shrink-0" />
            {certificate.date}
          </p>

          <p className="mt-3 text-[0.92rem] leading-relaxed text-muted md:mt-4">
            {certificate.intro}
          </p>

          <div className="mt-4 md:mt-6">
            <div className="mb-2.5 font-mono text-[11px] tracking-[0.14em] text-dim">
              SKILLS VALIDATED
            </div>
            <SkillChips skills={certificate.skills} />
          </div>

          {certificate.credentialUrl && (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-[0.9rem] font-bold text-brand-bright no-underline transition-colors duration-250 hover:text-brand"
            >
              View Credential
              <Icon name="external" className="size-3.5" />
            </a>
          )}
        </div>
      </Modal>
    </>
  )
}
