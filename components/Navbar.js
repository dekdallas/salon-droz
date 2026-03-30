'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Hours & Contact' },
]

const FRESHA_URL =
  'https://www.fresha.com/a/salon-droz-kelowna-162-rutland-road-north-95g6e5qk'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Close menu on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false)
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [menuOpen])

  return (
    <header
      style={{
        backgroundColor: 'var(--color-primary)',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.1)' : '1px solid transparent',
      }}
      className="sticky top-0 z-50 transition-all duration-200"
    >
      <div className="max-w-[1100px] mx-auto px-5 flex items-center justify-between h-16 md:h-[72px]">
        {/* Wordmark */}
        <Link
          href="/"
          className="font-[family-name:var(--font-playfair)] text-lg md:text-xl font-bold tracking-[0.12em] uppercase"
          style={{ color: 'var(--color-surface)' }}
          aria-label="Salon Droz — return to home"
        >
          Salon Droz
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = pathname === href
            return isActive ? (
              <span
                key={href}
                aria-current="page"
                className="text-sm tracking-widest uppercase"
                style={{
                  color: 'var(--color-accent)',
                  textDecoration: 'underline',
                  textUnderlineOffset: '4px',
                  cursor: 'default',
                }}
              >
                {label}
              </span>
            ) : (
              <Link
                key={href}
                href={href}
                className="text-sm tracking-widest uppercase transition-all duration-150"
                style={{ color: 'var(--color-surface)' }}
                onMouseOver={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                onMouseOut={(e) => (e.currentTarget.style.textDecoration = 'none')}
              >
                {label}
              </Link>
            )
          })}

          {/* Book Now — ghost gold button */}
          <a
            href={FRESHA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-widest uppercase px-5 py-2.5 transition-all duration-200 min-h-[44px] flex items-center"
            style={{
              border: '1px solid var(--color-accent)',
              color: 'var(--color-accent)',
              backgroundColor: 'transparent',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-accent)'
              e.currentTarget.style.color = 'var(--color-primary)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.color = 'var(--color-accent)'
            }}
          >
            Book Now
          </a>
        </nav>

        {/* Mobile: Book Now + Hamburger */}
        <div className="flex items-center gap-3 md:hidden">
          <a
            href={FRESHA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-widest uppercase px-4 py-2 min-h-[44px] flex items-center transition-all duration-200"
            style={{
              border: '1px solid var(--color-accent)',
              color: 'var(--color-accent)',
            }}
          >
            Book
          </a>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex flex-col justify-center items-center w-11 h-11 gap-[5px]"
            style={{ color: 'var(--color-surface)' }}
          >
            <span
              className="block w-6 h-px transition-all duration-200 origin-center"
              style={{
                backgroundColor: 'var(--color-surface)',
                transform: menuOpen ? 'translateY(6px) rotate(45deg)' : 'none',
              }}
            />
            <span
              className="block w-6 h-px transition-all duration-200"
              style={{
                backgroundColor: 'var(--color-surface)',
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-6 h-px transition-all duration-200 origin-center"
              style={{
                backgroundColor: 'var(--color-surface)',
                transform: menuOpen ? 'translateY(-6px) rotate(-45deg)' : 'none',
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="region"
        aria-label="Mobile navigation"
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: menuOpen ? '300px' : '0',
          borderTop: menuOpen ? '1px solid rgba(255,255,255,0.08)' : 'none',
        }}
      >
        <nav className="flex flex-col px-5 py-4 gap-1">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = pathname === href
            return isActive ? (
              <span
                key={href}
                aria-current="page"
                className="py-3 text-sm tracking-widest uppercase"
                style={{ color: 'var(--color-accent)' }}
              >
                {label}
              </span>
            ) : (
              <Link
                key={href}
                href={href}
                className="py-3 text-sm tracking-widest uppercase min-h-[44px] flex items-center"
                style={{ color: 'var(--color-surface)' }}
              >
                {label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
