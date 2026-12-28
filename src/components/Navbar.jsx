import { useEffect, useId, useState } from 'react'
import kodelaMark from '../assets/icon/kodela-mark.svg'
import './navbar.css'

const COMPACT_SCROLL_THRESHOLD = 64

const linkClassName =
  'inline-flex min-h-11 items-center text-sm font-medium text-secondary transition-colors duration-150 hover:text-[#8CB5F5] aria-[current=location]:text-[#8CB5F5]'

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
    <header className="sticky top-0 z-20 border-b border-line bg-canvas text-ink lg:static lg:h-20 lg:border-0">
      <nav
        aria-label="Navigasi utama"
        className="desktop-navbar hidden lg:flex"
        data-compact={isScrolled && !isTouchOpen}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsTouchOpen(false)
        }}
      >
        <a
          href={brandHref}
          aria-label="Kodela Studio"
          className="flex h-11 items-center rounded-full text-lg font-semibold"
          onClick={handleBrandClick}
        >
          <img src={kodelaMark} alt="" className="size-11 p-1.5" />
          <span className="navbar-reveal">
            <span><span className="pl-1 pr-5">Kodela Studio</span></span>
          </span>
        </a>
        {items.length > 0 && (
          <div className="navbar-reveal">
            <div>
              <div className="flex items-center gap-1 border-l border-line pl-3">
                {items.map(({ label, href }) => (
                  <a
                    key={href}
                    href={href}
                    aria-current={activeHref === href ? 'location' : undefined}
                    className={`${linkClassName} rounded-full px-3 hover:bg-raised`}
                    onClick={() => setIsTouchOpen(false)}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>

      <div className="page-container flex items-center justify-between gap-6 py-4 lg:hidden">
        {brandHref ? (
          <a
            href={brandHref}
            className="inline-flex min-h-11 items-center text-xl font-semibold"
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
            className="flex size-11 items-center justify-center rounded-lg border border-line text-secondary transition-colors duration-150 hover:bg-raised hover:text-ink lg:hidden"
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
          className={isOpen ? 'page-container absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-y border-line bg-canvas py-4 lg:hidden' : 'hidden'}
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
