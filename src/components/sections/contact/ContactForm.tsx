import { contact, profile } from '../../../data/site'
import useContactForm from '../../../hooks/useContactForm'
import Field from '../../ui/Field'
import Icon from '../../ui/Icon'

/** Right column of the contact section — the message form and its toast. */
export default function ContactForm() {
  const { values, status, setField, handleSubmit } = useContactForm(profile.email)
  const sending = status === 'sending'

  return (
    <div className="relative overflow-hidden rounded-[20px] border border-line bg-panel p-7 pb-8 min-[640px]:px-10 min-[640px]:pt-10 min-[640px]:pb-11">
      {/* corner glow */}
      <span className="pointer-events-none absolute -top-15 -right-15 size-50 bg-[radial-gradient(circle,rgb(52_211_153/0.08)_0%,transparent_70%)]" />

      <h3 className="mb-2 font-display text-[1.45rem] font-bold text-ink">{contact.formTitle}</h3>
      <p className="mb-8 text-[0.9rem] text-muted">{contact.formSubtitle}</p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid gap-4 min-[640px]:grid-cols-2">
          <Field
            label="YOUR NAME"
            value={values.name}
            onChange={(value) => setField('name', value)}
            placeholder="John Doe"
            autoComplete="name"
            required
          />
          <Field
            label="YOUR EMAIL"
            type="email"
            value={values.email}
            onChange={(value) => setField('email', value)}
            placeholder="john@example.com"
            autoComplete="email"
            required
          />
        </div>

        <Field
          label="SUBJECT"
          value={values.subject}
          onChange={(value) => setField('subject', value)}
          placeholder="Project Inquiry / Job Opportunity / Collaboration..."
          required
        />

        <Field
          label="MESSAGE"
          multiline
          value={values.message}
          onChange={(value) => setField('message', value)}
          placeholder="Hey Maryam! I'd love to discuss..."
          required
        />

        <button
          type="submit"
          disabled={sending}
          className="mt-1.5 flex w-full items-center justify-center gap-2.5 rounded-[10px] bg-brand px-7 py-4 font-sans text-[0.97rem] font-bold text-[#04120c] transition-[transform,box-shadow,background-color] duration-250 hover:-translate-y-[3px] hover:bg-brand-bright hover:shadow-[0_12px_30px_-8px_rgb(52_211_153/0.55)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {sending ? (
            <>
              <Icon name="spinner" className="size-[18px] animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Icon name="send" className="size-[18px]" />
              Send Message
            </>
          )}
        </button>
      </form>

      {status === 'sent' && (
        <div
          role="status"
          className="mt-4 flex items-center gap-3 rounded-[10px] border border-brand/30 bg-brand/8 px-[18px] py-3.5 text-[0.9rem] font-semibold text-brand-bright"
        >
          <Icon name="check" className="size-[18px] shrink-0" />
          Message sent! I&apos;ll reply within 24 hours.
        </div>
      )}
    </div>
  )
}
