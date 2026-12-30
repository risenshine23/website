import { business } from '../content/business'
import { Gallery } from './Gallery'
import { Icon } from './Icon'

export function Showcase() {
  return (
    <section className="section showcase" id="showcase" aria-labelledby="showcase-heading" tabIndex={-1}>
      <Gallery />
      <div className="container">
        <a className="text-link" href={business.facebook}>See more work on Facebook <Icon name="external" /></a>
      </div>
    </section>
  )
}
