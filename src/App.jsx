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
      <main id="beranda" className="bg-paper text-ink">
        <Hero />
        <ServicesSection />
        <PortfolioSection />
      </main>
      <footer className="bg-black text-white">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 border-t border-white/25 px-6 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-10">
          <p className="text-2xl font-semibold tracking-[-0.04em]">Kodela Studio</p>
          <a href="#beranda" className="w-fit border-b border-white/60 pb-1 text-sm font-medium hover:border-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            Kembali ke atas
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
