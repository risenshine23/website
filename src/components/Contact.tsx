import { business } from '../content/business'
import { Icon } from './Icon'
import { EstimateLinks } from './EstimateLinks'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-heading" tabIndex={-1}>
      <div className="container contact-grid">
        <SectionHeading id="contact-heading" title="Get in touch">
          Tell us what needs cleaning and where you’re located.
        </SectionHeading>
        <div className="contact-actions">
          <EstimateLinks />
          <div>
            <a className="button button-outline" href={`mailto:${business.email}`}><Icon name="mail" /> Email to schedule or chat</a>
            <p className="contact-detail">{business.email}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
