import { Link } from '@tanstack/react-router'
import { Icon } from './Icon'
import { Logo } from './Logo'
import { WhatsAppButton } from './WhatsAppButton'
import { mapsHref, site, waHref } from '../lib/site'

const currentYear = new Date().getFullYear()

const footerNav = [
  { to: '/', label: 'Beranda' },
  { to: '/tentang', label: 'Tentang' },
  { to: '/harga', label: 'Harga' },
  { to: '/ulasan', label: 'Ulasan' },
  { to: '/kontak', label: 'Kontak' },
] as const

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>
              Laundry kiloan Rp5.000 per kg untuk warga Bulusan, Tembalang, dan
              sekitarnya. Bersih, wangi, rapi — pesan lewat WhatsApp.
            </p>
            <WhatsAppButton className="footer-cta" label="Chat Berkah Laundry" />
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">Navigasi</h2>
            <nav className="footer-nav" aria-label="Navigasi footer">
              {footerNav.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">Kontak</h2>
            <address className="footer-address">
              <a href={mapsHref} target="_blank" rel="noopener noreferrer">
                <Icon name="pin" size={18} />
                <span>{site.address}</span>
              </a>
              <a href={waHref()} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={18} />
                <span>{site.phoneDisplay}</span>
              </a>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {currentYear} {site.name}. Laundry kiloan di Tembalang.
          </span>
          <span>Rp5.000 / kg · Bulusan, Semarang</span>
        </div>
      </div>
    </footer>
  )
}
