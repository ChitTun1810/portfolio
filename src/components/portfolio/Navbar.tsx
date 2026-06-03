'use client'
import { useEffect, useState } from 'react'
import type { Profile } from '@/types'

export default function Navbar({ profile }: { profile: Profile }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const sections = document.querySelectorAll('section[id]')
      let current = 'hero'
      sections.forEach(sec => {
        if (window.scrollY >= (sec as HTMLElement).offsetTop - 100) current = sec.id
      })
      setActiveSection(current)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#experience', label: 'Experience' },
  ]

  return (
    <nav id="navbar" className={scrolled ? 'scrolled' : ''} role="navigation" aria-label="Main navigation">
      <div className="nav-inner">
        <a href="#hero" className="nav-logo">{profile.name}</a>
        <div className={`nav-links${menuOpen ? ' open' : ''}`} id="nav-links">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className={activeSection === l.href.slice(1) ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
            >{l.label}</a>
          ))}
          <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
        <button className="nav-toggle" id="nav-toggle" aria-label="Toggle mobile menu" onClick={() => setMenuOpen(v => !v)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
