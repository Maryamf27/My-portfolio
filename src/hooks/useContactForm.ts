import { useEffect, useRef, useState } from 'react'
import type { ContactFormValues, SubmitStatus } from '../types'

const EMPTY: ContactFormValues = { name: '', email: '', subject: '', message: '' }

/** How long the "sending…" state is held before the mail client opens. */
const SEND_DELAY = 1200
/** How long the success toast stays visible. */
const TOAST_DURATION = 5000

interface UseContactFormResult {
  values: ContactFormValues
  status: SubmitStatus
  setField: (field: keyof ContactFormValues, value: string) => void
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void
}

/**
 * Owns the contact form's state. There's no backend, so a valid submission
 * hands off to the visitor's mail client via a prefilled `mailto:` link —
 * same behaviour as the original site.
 */
export default function useContactForm(recipient: string): UseContactFormResult {
  const [values, setValues] = useState<ContactFormValues>(EMPTY)
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  // Never fire a timer against an unmounted form.
  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach(clearTimeout)
  }, [])

  const setField = (field: keyof ContactFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const isComplete = Object.values(values).every((value) => value.trim().length > 0)
    if (!isComplete || status === 'sending') return

    setStatus('sending')

    timers.current.push(
      setTimeout(() => {
        const body = `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`
        window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(
          values.subject,
        )}&body=${encodeURIComponent(body)}`

        setValues(EMPTY)
        setStatus('sent')

        timers.current.push(setTimeout(() => setStatus('idle'), TOAST_DURATION))
      }, SEND_DELAY),
    )
  }

  return { values, status, setField, handleSubmit }
}
