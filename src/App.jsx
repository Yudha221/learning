import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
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

gsap.registerPlugin(ScrollTrigger)

const navigationItems = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Portofolio', href: '#portofolio' },
  ...(benefitList.length > 0 ? [{ label: 'Keunggulan', href: '#keunggulan' }] : []),
  ...(processList.length > 0 ? [{ label: 'Proses', href: '#proses' }] : []),
  ...(faqList.length > 0 ? [{ label: 'FAQ', href: '#faq' }] : []),
]

function App() {
  const mainRef = useRef(null)

  useLayoutEffect(() => {
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const revealOptions = {
        opacity: 0,
        duration: 0.75,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
      }
      const triggerOptions = {
        start: 'top bottom',
        end: 'bottom top',
        toggleActions: 'play reset play reset',
      }
      const delay = 0.12
      const stagger = 0.18
      const heroItems = mainRef.current.querySelectorAll('[data-hero-reveal]')

      gsap.from(heroItems, {
        ...revealOptions,
        y: 28,
        delay,
        stagger,
        scrollTrigger: {
          trigger: heroItems[0].closest('section'),
          ...triggerOptions,
        },
      })

      const items = mainRef.current.querySelectorAll('[data-reveal] > li')

      items.forEach((item) => {
        const isSecondInPair = item.matches(':nth-child(even)')

        gsap.from(item, {
          ...revealOptions,
          y: 20,
          delay: isSecondInPair ? delay + stagger : delay,
          scrollTrigger: {
            trigger: item,
            ...triggerOptions,
          },
        })
      })
    })

    return () => media.revert()
  }, [])

  return (
    <>
      <Navbar items={navigationItems} />
      <main id="beranda" className="bg-canvas text-ink">

      <main id="beranda" className="bg-canvas text-ink lg:scroll-mt-20">
 main
        <Hero />
        <ServicesSection />
        <PortfolioSection />
        <WhyChooseUsSection benefits={benefitList} />
        <WorkProcessSection processes={processList} />
        <FAQSection faqs={faqList} />
      </main>
      <footer className="bg-canvas text-ink">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 border-t border-highlight/20 px-6 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-10">
          <p className="text-2xl font-semibold tracking-[-0.04em]">Kodela Studio</p>
          <a href="#beranda" className="w-fit border-b border-accent pb-1 text-sm font-medium transition-colors hover:border-highlight hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight">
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
