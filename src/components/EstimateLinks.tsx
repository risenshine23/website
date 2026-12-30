import { business } from '../content/business'
import { Icon } from './Icon'

export function EstimateLinks() {
  return (
    <div className="estimate-actions">
      <a className="button button-gold" href={`sms:${business.phone.number}`}>
        <Icon name="message" /> Text for an estimate
      </a>
      <a className="button button-outline" href={`tel:${business.phone.number}`}>
        <Icon name="phone" /> Call {business.phone.display}
      </a>
    </div>
  )
}
