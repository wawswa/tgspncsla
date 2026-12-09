import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Icon } from './Icon'
import { Logo } from './Logo'
import { WhatsAppButton } from './WhatsAppButton'

const navItems = [
  { to: '/', label: 'Beranda', exact: true },
  { to: '/tentang', label: 'Tentang', exact: false },
  { to: '/harga', label: 'Harga', exact: false },
  { to: '/ulasan', label: 'Ulasan', exact: false },
  { to: '/kontak', label: 'Kontak', exact: false },
] as const

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />

        <nav className="primary-nav" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="nav-link"
              activeOptions={{ exact: item.exact }}
              activeProps={{ className: 'nav-link is-active', 'aria-current': 'page' }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <WhatsAppButton className="header-cta" label="Pesan via WhatsApp" size={17} />
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
            <span>{menuOpen ? 'Tutup' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Navigasi seluler">
          <div className="container mobile-nav-inner">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="mobile-nav-link"
                activeOptions={{ exact: item.exact }}
                activeProps={{
                  className: 'mobile-nav-link is-active',
                  'aria-current': 'page',
                }}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <WhatsAppButton
              className="mobile-nav-cta"
              label="Pesan via WhatsApp"
              onClick={() => setMenuOpen(false)}
            />
          </div>
        </nav>
      )}
    </header>
  )
}
