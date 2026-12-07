import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Projects from './components/Projects.jsx'
import Gallery from './components/Gallery.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import { useState } from 'react'

export default function App() {
  const [galleryFilter, setGalleryFilter] = useState('all')

  const showWorks = (filter) => {
    setGalleryFilter(filter)
    document.getElementById('trabajos')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <a className="skip-link" href="#main">Saltar al contenido</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services onShowWorks={showWorks} />
        <Projects />
        <Gallery filter={galleryFilter} onFilterChange={setGalleryFilter} />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
