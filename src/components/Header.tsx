import { navigation } from '../content/business'
import { Brand } from './Brand'

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav aria-label="Main navigation">
          <ul role="list">
            {navigation.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
          </ul>
        </nav>
      </div>
    </header>
  )
}
