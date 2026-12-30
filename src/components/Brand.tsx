import { business, photo } from '../content/business'

export function Brand() {
  return (
    <a className="brand" href="#where-we-serve" aria-label={business.fullName}>
      <img src={photo('rise-n-shine-logo')} alt="" width="74" height="74" />
      <span>
        <strong>{business.shortName}</strong>
        <small>Exterior Gutter &amp; Window Cleaning</small>
      </span>
    </a>
  )
}
