import Reveal from './Reveal'

export interface SectionHeadProps {
  eyebrow: string
  title: string
}

/** The centred `EYEBROW → Title` block that opens every section. */
export default function SectionHead({ eyebrow, title }: SectionHeadProps) {
  return (
    <Reveal className="mb-16 text-center">
      <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.14em] text-brand">
        <span className="h-px w-6 bg-brand-deep" />
        {eyebrow}
        <span className="h-px w-6 bg-brand-deep" />
      </div>
      <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,2.8rem)] font-bold tracking-[-0.01em] text-ink">
        {title}
      </h2>
    </Reveal>
  )
}
