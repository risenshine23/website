import { business } from '../content/business'
import { Icon } from './Icon'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>{business.fullName}</p>
        <a className="text-link" href={business.facebook}>Facebook <Icon name="external" /></a>
      </div>
    </footer>
  )
}
