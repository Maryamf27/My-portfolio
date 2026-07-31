import { certificates } from '../../data/site'
import SectionHead from '../ui/SectionHead'
import CertificateCard from './certificates/CertificateCard'

export default function Certificates() {
  return (
    <section id="certificates" className="relative z-2 bg-soft px-6 pb-35">
      <div className="mx-auto max-w-285">
        <SectionHead eyebrow="CERTIFICATES" title="Internships & Recognition" />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-7">
          {certificates.map((certificate) => (
            <CertificateCard key={certificate.title} certificate={certificate} />
          ))}
        </div>
      </div>
    </section>
  )
}
