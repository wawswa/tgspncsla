import { createFileRoute } from '@tanstack/react-router'
import { ContactDetails } from '../components/ContactDetails'
import { FaqList } from '../components/FaqList'
import { Icon } from '../components/Icon'
import { MapEmbed } from '../components/MapEmbed'
import { PageHero } from '../components/PageHero'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { usePageMeta } from '../hooks/usePageMeta'
import { mapsHref, site } from '../lib/site'

export const Route = createFileRoute('/kontak')({
  component: KontakPage,
})

function KontakPage() {
  usePageMeta(
    'Kontak & FAQ',
    'Hubungi Berkah Laundry di WhatsApp 0858-6876-1436. Alamat Jl. Gondang Timur IV No.60, Bulusan, Tembalang. Lihat peta dan FAQ.',
  )

  return (
    <>
      <PageHero
        kicker="Kontak"
        title={
          <>
            Tanya dulu,
            <br />
            <em>pesan kemudian.</em>
          </>
        }
        lede="Pemesanan hanya melalui WhatsApp. Lihat alamat, buka peta, atau cek jawaban pertanyaan yang paling sering ditanyakan di bawah."
      />

      <section className="section page-first-section">
        <div className="container contact-grid contact-grid--page">
          <div className="contact-card">
            <span className="kicker">Hubungi kami</span>
            <h2>Berkah Laundry, siap membantu.</h2>
            <p>
              Chat langsung ke WhatsApp untuk memesan, menanyakan tarif, atau
              memastikan arah ke lokasi. Kami balas secepatnya saat pesan masuk.
            </p>
            <ContactDetails />
            <p className="contact-note">
              Pemesanan hanya melalui WhatsApp {site.phoneDisplay}.
            </p>
          </div>

          <div className="contact-map-col">
            <MapEmbed />
            <a
              className="map-link"
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="pin" size={16} />
              Lihat rute di Google Maps
              <Icon name="arrow" size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="section section--soft" id="faq">
        <div className="container faq-layout">
          <div className="faq-intro">
            <span className="kicker">FAQ</span>
            <h2>Pertanyaan yang sering muncul.</h2>
            <p>
              Belum ketemu jawabannya? Tanya langsung saja — tidak perlu malu
              atau langsung memesan.
            </p>
            <WhatsAppButton label="Tanya via WhatsApp" />
          </div>
          <FaqList />
        </div>
      </section>
    </>
  )
}
