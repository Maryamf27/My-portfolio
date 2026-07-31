import { useId } from 'react'
import cn from '../../lib/cn'

interface BaseProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  required?: boolean
  autoComplete?: string
  className?: string
}

interface FieldProps extends BaseProps {
  type?: 'text' | 'email'
  /** Renders a <textarea> instead of an <input>. */
  multiline?: boolean
}

const control =
  'w-full rounded-[10px] border border-line bg-white/3 px-4 py-3.5 font-sans text-[0.92rem] text-ink outline-none transition-[border-color,background-color,box-shadow] duration-250 placeholder:text-dim focus:border-brand focus:bg-brand/4 focus:shadow-[0_0_0_3px_rgb(52_211_153/0.1)]'

/** Labelled form control used by the contact form. */
export default function Field({
  label,
  value,
  onChange,
  placeholder,
  required,
  autoComplete,
  type = 'text',
  multiline = false,
  className,
}: FieldProps) {
  const id = useId()

  return (
    <div className={cn('mb-[18px] flex flex-col gap-2', className)}>
      <label htmlFor={id} className="font-mono text-[11px] tracking-[0.1em] text-muted">
        {label}
      </label>

      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          required={required}
          className={cn(control, 'min-h-35 resize-y leading-relaxed')}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          className={control}
        />
      )}
    </div>
  )
}
