import { useEffect, useId, useState } from 'react'
import kodelaMark from '../assets/icon/kodela-mark.svg'
import './navbar.css'

const COMPACT_SCROLL_THRESHOLD = 64

const linkClassName =
  'inline-flex min-h-11 items-center border-b-2 border-transparent text-sm font-semibold transition-colors hover:border-accent hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight'

function Navbar({ items }) {
  const [activeHref, setActiveHref] = useState(items[0]?.href)
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isTouchOpen, setIsTouchOpen] = useState(false)
  const panelId = useId()
  const hasMobileMenu = items.length >= 2
  const brandHref = items.find(({ href }) => href === '#beranda')?.href

  useEffect(() => {
    const sections = items.map(({ href }) => document.getElementById(href.slice(1))).filter(Boolean)

    function updateScrollState() {
      setIsScrolled(window.scrollY > COMPACT_SCROLL_THRESHOLD)
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      const activeSection = atBottom
        ? sections.at(-1)
        : sections.findLast((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.35)
      setActiveHref(activeSection ? `#${activeSection.id}` : items[0]?.href)
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)
    const observer = new ResizeObserver(updateScrollState)
    observer.observe(document.body)
    return () => {
      window.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
      observer.disconnect()
    }
  }, [items])

  function handleBrandClick(event) {
    if (isScrolled && !isTouchOpen && event.nativeEvent.pointerType === 'touch') {
      event.preventDefault()
      event.currentTarget.focus()
      setIsTouchOpen(true)
      return
    }

    setIsTouchOpen(false)
  }

  return (
    <header className="border-b border-highlight/20 bg-canvas text-ink">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-4 sm:px-10">
        {brandHref ? (
          <a
            href={brandHref}
            className="inline-flex min-h-11 items-center text-xl font-semibold tracking-[-0.04em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
          >
            Kodela Studio
          </a>
        ) : (
          <span className="inline-flex min-h-11 items-center text-xl font-semibold">Kodela Studio</span>
        )}

        {items.length === 1 && (
          <nav aria-label="Navigasi utama" className="lg:hidden">
            <a href={items[0].href} className={linkClassName} aria-current="location">
              {items[0].label}
            </a>
          </nav>
        )}

        {hasMobileMenu && (
          <button
            type="button"
            aria-label={isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={() => setIsOpen((open) => !open)}
            className="flex size-11 flex-col items-center justify-center gap-1.5 border border-accent hover:border-highlight hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight md:hidden"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[18px]" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              {isOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        )}
      </div>

      {hasMobileMenu && (
        <nav
          id={panelId}
          aria-label="Navigasi mobile"
          className={isOpen ? 'border-t border-highlight/20 px-6 py-4 sm:px-10 md:hidden' : 'hidden'}
        >
          <div className="flex flex-col gap-1">
            {items.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                aria-current={activeHref === href ? 'location' : undefined}
                className={linkClassName}
                onClick={() => setIsOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}

export default Navbar
