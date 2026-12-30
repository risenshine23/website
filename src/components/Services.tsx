import { services } from '../content/services'
import { SectionHeading } from './SectionHeading'
import { ServiceItem } from './ServiceItem'

export function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-heading" tabIndex={-1}>
      <div className="container">
        <div className="services-layout">
          <SectionHeading id="services-heading" title="Services" />
          <ul className="service-list" role="list">
            {services.map(service => <ServiceItem key={service.title} service={service} />)}
          </ul>
        </div>
      </div>
    </section>
  )
}
