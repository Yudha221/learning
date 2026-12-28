import Navbar from './components/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import ServicesSection from './sections/ServicesSection.jsx'
import PortfolioSection from './sections/PortfolioSection.jsx'
import WhyChooseUsSection from './sections/WhyChooseUsSection.jsx'
import WorkProcessSection from './sections/WorkProcessSection.jsx'
import FAQSection from './sections/FAQSection.jsx'
import { benefitList } from './data/benefit-list.js'
import { processList } from './data/process-list.js'
import { faqList } from './data/faq-list.js'

const navigationItems = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Portofolio', href: '#portofolio' },
  ...(benefitList.length > 0 ? [{ label: 'Keunggulan', href: '#keunggulan' }] : []),
  ...(processList.length > 0 ? [{ label: 'Proses', href: '#proses' }] : []),
  ...(faqList.length > 0 ? [{ label: 'FAQ', href: '#faq' }] : []),
]

function App() {
  return (
    <>
      <Navbar items={navigationItems} />
      <main id="beranda" className="bg-canvas text-ink lg:scroll-mt-20">
        <Hero />
        <ServicesSection />
        <PortfolioSection />
        <WhyChooseUsSection benefits={benefitList} />
        <WorkProcessSection processes={processList} />
        <FAQSection faqs={faqList} />
      </main>
      <footer className="border-t border-line bg-canvas text-ink">
        <div className="page-container flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xl font-semibold">Kodela Studio</p>
          <a href="#beranda" className="text-link">
            Kembali ke atas
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[18px]" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20V4m-6 6 6-6 6 6" />
            </svg>
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
