import { useEffect } from 'react'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Showcase } from './components/Showcase'

export function App() {
  useEffect(() => {
    // A QR link can arrive before React mounts the destination section.
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Services />
        <Showcase />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
