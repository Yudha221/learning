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
      <main id="beranda" className="bg-canvas text-ink">
        <Hero />
        <ServicesSection />
        <PortfolioSection />
      </main>
      <footer className="bg-canvas text-ink">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 border-t border-highlight/20 px-6 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-10">
          <p className="text-2xl font-semibold tracking-[-0.04em]">Kodela Studio</p>
          <a href="#beranda" className="w-fit border-b border-accent pb-1 text-sm font-medium transition-colors hover:border-highlight hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight">
            Kembali ke atas
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
