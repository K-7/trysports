import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BRAND, NAV } from '../../data/site.js'
import Logo from '../ui/Logo.jsx'
import Icon from '../ui/Icon.jsx'
import MobileMenu from './MobileMenu.jsx'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [pathname])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-volt focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-pitch"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-line bg-pitch/90 backdrop-blur-md'
            : 'border-transparent bg-gradient-to-b from-pitch/70 to-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
          <Link to="/" aria-label={`${BRAND} home`}>
            <Logo eager />
          </Link>

          <nav className="hidden items-center gap-10 md:flex" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `font-body text-[0.8125rem] font-semibold tracking-[0.18em] uppercase transition-colors duration-300 ${
                    isActive ? 'text-volt' : 'text-bone hover:text-volt'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="bg-volt px-6 py-3 font-body text-[0.75rem] font-semibold tracking-[0.16em] text-pitch uppercase transition-colors duration-300 hover:bg-bone"
            >
              Plan your event
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="-mr-2 flex h-11 w-11 items-center justify-center text-bone md:hidden"
          >
            <Icon name="menu" className="text-xl" />
          </button>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
