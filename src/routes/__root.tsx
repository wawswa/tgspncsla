import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { FloatingWhatsApp } from '../components/FloatingWhatsApp'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { usePageMeta } from '../hooks/usePageMeta'

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
})

function RootLayout() {
  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Lewati ke konten
      </a>
      <Header />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

function NotFoundPage() {
  usePageMeta(
    'Halaman tidak ditemukan',
    'Halaman yang kamu cari tidak tersedia di Berkah Laundry.',
  )

  return (
    <section className="not-found">
      <div className="container not-found-inner">
        <span className="kicker">404</span>
        <h1>Cucian ini tidak ketemu.</h1>
        <p>
          Halaman yang kamu tuju sudah dipindah atau memang tidak pernah ada.
          Kembali ke beranda, atau langsung chat kami.
        </p>
        <div className="not-found-actions">
          <Link className="btn btn--primary" to="/">
            Kembali ke beranda
          </Link>
          <WhatsAppButton className="btn--ghost" label="Tanya via WhatsApp" />
        </div>
      </div>
    </section>
  )
}
