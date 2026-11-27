import { useEffect, useState } from 'react'
import { site, navLinks } from '../data/site.js'
import { MenuIcon, CloseIcon } from './Icons.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import '../styles/Navbar.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Add a background to the navbar once the page is scrolled.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!menuOpen) return
    const handleKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`navbar ${scrolled || menuOpen ? 'navbar--solid' : ''}`}>
      <nav className="navbar__inner container" aria-label="Main navigation">
        <a href="#top" className="navbar__logo" onClick={closeMenu}>
          <span className="navbar__logo-mark">{site.initials}</span>
          <span className="navbar__logo-text">{site.name}</span>
        </a>

        <ul className={`navbar__links ${menuOpen ? 'is-open' : ''}`} id="nav-menu">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="navbar__link" onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
          <li className="navbar__cta-mobile">
            <a href={`mailto:${site.email}`} className="btn btn-primary" onClick={closeMenu}>
              Email me
            </a>
          </li>
        </ul>

        <ThemeToggle />

        <a href="#contact" className="btn btn-secondary navbar__cta">
          Get in touch
        </a>

        <button
          type="button"
          className="navbar__toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>
    </header>
  )
}
