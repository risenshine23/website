import type { Service } from '../content/services'

export function ServiceItem({ service }: { service: Service }) {
  return (
    <li className="service-item">
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </li>
  )
}
