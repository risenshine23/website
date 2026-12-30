import { business, photo } from '../content/business'
import { Icon } from './Icon'
import { EstimateLinks } from './EstimateLinks'

export function Hero() {
  return (
    <section className="hero" id="where-we-serve" aria-labelledby="hero-heading" tabIndex={-1}>
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 id="hero-heading">Windows, gutters &amp; pressure washing</h1>
          <p className="hero-description">For homes and businesses.</p>
          <div className="service-area">
            <p><Icon name="pin" /> {business.area}.</p>
          </div>
          <EstimateLinks />
          <p className="trust"><Icon name="check" /> Licensed and insured</p>
        </div>
        <img className="hero-visual" src={photo('green-bay-exterior')} width="720" height="960" fetchPriority="high"
          alt="Exterior of a brick home with tall windows and an elevated deck, photographed by Rise N’ Shine." />
      </div>
    </section>
  )
}
