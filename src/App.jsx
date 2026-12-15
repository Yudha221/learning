import Navbar from './components/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import ServicesSection from './sections/ServicesSection.jsx'
import PortfolioSection from './sections/PortfolioSection.jsx'

const navigationItems = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Portofolio', href: '#portofolio' },
]

function App() {
  return (
    <>
      <Navbar items={navigationItems} />
      <main id="beranda" className="bg-white text-slate-900">
        <Hero />
        <ServicesSection />
        <PortfolioSection />
      </main>
    </>
  )
}

export default App
