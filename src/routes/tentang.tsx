import { createFileRoute } from '@tanstack/react-router'
import { Icon } from '../components/Icon'
import { PageHero } from '../components/PageHero'
import { SectionHead } from '../components/SectionHead'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { usePageMeta } from '../hooks/usePageMeta'
import { mapsHref, site } from '../lib/site'

export const Route = createFileRoute('/tentang')({
  component: TentangPage,
})

const values = [
  {
    icon: 'bubble' as const,
    title: 'Teliti',
    body: 'Cucian diperiksa, dicuci sampai bersih, lalu dikeringkan dengan benar sebelum dilipat.',
  },
  {
    icon: 'wallet' as const,
    title: 'Jujur',
    body: 'Harga dihitung per kilogram dan ditimbang di depanmu. Tidak ada hitungan yang membingungkan.',
  },
  {
    icon: 'chat' as const,
    title: 'Ramah',
    body: 'Tanya dulu juga boleh. Kami bantu jawab lewat WhatsApp tanpa harus langsung memesan.',
  },
]

function TentangPage() {
  usePageMeta(
    'Tentang Kami',
    'Berkah Laundry adalah laundry kiloan di Bulusan, Tembalang, Semarang. Harga Rp5.000 per kg, pesan via WhatsApp.',
  )

  return (
    <>
      <PageHero
        kicker="Tentang kami"
        title={
          <>
            Laundry tetangga,
            <br />
            <em>hasil rapi.</em>
          </>
        }
        lede="Berkah Laundry melayani cuci kiloan untuk warga Bulusan, Tembalang, dan sekitarnya. Dekat, jelas, dan mudah dihubungi."
      />

      <section className="section page-first-section">
        <div className="container about-grid">
          <div className="about-media">
            <div className="about-photo-wrap">
              <img
                src="/images/tentang.webp"
                srcSet="/images/tentang-sm.webp 800w, /images/tentang.webp 1400w"
                sizes="(max-width: 900px) 90vw, 540px"
                alt="Ruang laundry bersih dengan mesin cuci dan rak handuk"
                width="1400"
                height="1050"
                fetchPriority="high"
              />
            </div>
            <div className="about-quote">
              <Icon name="sparkle" size={18} />
              <p>Cucian beres, waktu kembali jadi milikmu.</p>
            </div>
          </div>

          <div className="about-copy">
            <span className="kicker">Cerita kami</span>
            <h2>Urusan cucian, kami yang urus.</h2>
            <p>
              Berkah Laundry berangkat dari satu ide sederhana: urusan cuci
              seharusnya tidak menyita waktu. Cukup pesan lewat WhatsApp, antar
              cucian ke lokasi, lalu ambil saat sudah siap.
            </p>
            <p>
              Kami melayani warga sekitar dengan harga Rp5.000 per kilogram.
              Setiap cucian ditangani dengan teliti — dari proses cuci, bilas,
              sampai lipatan akhir.
            </p>
            <div className="mini-facts">
              <div>
                <strong>Rp5.000</strong>
                <span>per kilogram</span>
              </div>
              <div>
                <strong>WhatsApp</strong>
                <span>cara memesan</span>
              </div>
              <div>
                <strong>Bulusan</strong>
                <span>Tembalang</span>
              </div>
            </div>
            <WhatsAppButton label="Sapa kami di WhatsApp" />
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead
            kicker="Yang kami jaga"
            title="Sederhana, tapi tidak asal-asalan."
            lede="Tiga hal yang selalu kami pegang saat menangani cucian pelanggan."
          />
          <div className="feature-grid feature-grid--3">
            {values.map((value, index) => (
              <article className="feature-card" key={value.title}>
                <span className="feature-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="feature-icon">
                  <Icon name={value.icon} size={22} />
                </span>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="location-strip">
            <div>
              <span className="kicker">Lokasi</span>
              <h2>Dekat dari Bulusan dan Tembalang.</h2>
              <p>{site.address}</p>
            </div>
            <div className="location-actions">
              <WhatsAppButton label="Tanya lokasi" />
              <a
                className="btn btn--ghost"
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka Google Maps
                <Icon name="arrow" size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
