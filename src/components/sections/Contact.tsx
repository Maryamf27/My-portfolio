import SectionHead from '../ui/SectionHead'
import ContactDetails from './contact/ContactDetails'
import ContactForm from './contact/ContactForm'

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative z-2 border-t border-line bg-gradient-to-b from-soft to-base px-6 pt-30 pb-35"
    >
      <div className="mx-auto max-w-[1140px]">
        <SectionHead eyebrow="CONTACT" title="Let's Work Together" />

        <div className="grid items-start gap-12 min-[900px]:grid-cols-[1fr_1.4fr] min-[900px]:gap-16">
          <ContactDetails />
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
