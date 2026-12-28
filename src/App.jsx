import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import ServicesSection from './sections/ServicesSection.jsx'
import PortfolioSection from './sections/PortfolioSection.jsx'

gsap.registerPlugin(ScrollTrigger)

const navigationItems = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Portofolio', href: '#portofolio' },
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
<<<<<<< Updated upstream
      <main id="beranda" className="bg-canvas text-ink">
=======
      <main ref={mainRef} id="beranda" className="bg-canvas text-ink lg:scroll-mt-20">
>>>>>>> Stashed changes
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
