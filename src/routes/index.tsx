import { createFileRoute, Link } from '@tanstack/react-router'
import { CtaBanner } from '../components/CtaBanner'
import { ContactDetails } from '../components/ContactDetails'
import { Icon } from '../components/Icon'
import { MapEmbed } from '../components/MapEmbed'
import { Marquee } from '../components/Marquee'
import { ReviewCard } from '../components/ReviewCard'
import { SectionHead } from '../components/SectionHead'
import { Stars } from '../components/Stars'
import { WhatsAppButton } from '../components/WhatsAppButton'
import {
  averageRating,
  averageRatingLabel,
  reviewCount,
  reviews,
} from '../data/reviews'
import { usePageMeta } from '../hooks/usePageMeta'
import { site } from '../lib/site'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const features = [
  {
    icon: 'shirt' as const,
    title: 'Dicuci sampai bersih',
    body: 'Pakaian dicuci dengan sabun yang tepat, dibilas tuntas, dan dikeringkan sampai benar-benar kering.',
  },
  {
    icon: 'wallet' as const,
    title: 'Harga jelas per kilo',
    body: 'Rp5.000 per kg. Berat ditimbang saat serah terima, jadi hitungannya transparan dan mudah dicek.',
  },
  {
    icon: 'chat' as const,
    title: 'Pesan cukup lewat WhatsApp',
    body: 'Tanpa aplikasi baru atau formulir panjang. Chat, antar cucian, lalu ambil saat sudah siap.',
  },
  {
    icon: 'pin' as const,
    title: 'Dekat dari Tembalang',
    body: 'Berlokasi di Bulusan, dekat dengan kampus dan permukiman Tembalang. Mudah dijangkau.',
  },
]

function HomePage() {
  usePageMeta(
    'Laundry Kiloan Rp5.000/kg di Tembalang',
    site.description,
  )

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="kicker">Laundry kiloan · Bulusan, Tembalang</span>
            <h1>
              Cucian bersih,
              <br />
              wangi, dan rapi.
              <br />
              <em>Tanpa ribet.</em>
            </h1>
            <p className="hero-lede">
              Berkah Laundry melayani cuci kiloan warga Bulusan, Tembalang, dan
              sekitarnya. Serahkan cucianmu, kami cuci sampai bersih — pesan
              langsung lewat WhatsApp.
            </p>
            <div className="hero-actions">
              <WhatsAppButton label="Pesan via WhatsApp" />
              <Link className="btn btn--ghost" to="/harga">
                Lihat harga
                <Icon name="arrow" size={17} />
              </Link>
            </div>
            <div className="hero-proof">
              <Stars rating={averageRating} />
              <span>
                <strong>{averageRatingLabel} dari 5</strong> · {reviewCount} ulasan
                pelanggan
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-photo-wrap">
              <img
                className="hero-photo"
                src="/images/hero.webp"
                srcSet="/images/hero-sm.webp 900w, /images/hero.webp 1200w"
                sizes="(max-width: 900px) 88vw, 440px"
                alt="Tumpukan pakaian rajut bersih dan terlipat rapi"
                width="1200"
                height="1500"
                fetchPriority="high"
              />
            </div>
            <span className="hero-location">
              <Icon name="pin" size={15} />
              Bulusan, Tembalang
            </span>
            <div className="price-sticker">
              <span className="price-sticker-label">Harga laundry</span>
              <span className="price-sticker-value">Rp5.000</span>
              <span className="price-sticker-unit">per kg</span>
            </div>
            <span className="hero-dots" aria-hidden="true" />
          </div>
        </div>
      </section>

      <Marquee />

      <section className="section section--soft" id="tentang">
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
                loading="lazy"
              />
            </div>
            <div className="about-quote">
              <Icon name="sparkle" size={18} />
              <p>Satu kilo, satu langkah lebih ringan.</p>
            </div>
          </div>

          <div className="about-copy">
            <span className="kicker">Tentang Berkah Laundry</span>
            <h2>Laundry tetangga yang bikin cucian terasa baru.</h2>
            <p>
              Berkah Laundry hadir untuk meringankan urusan cuci-menCUCI warga
              Tembalang. Cukup chat, antar cucianmu, lalu ambil saat sudah siap.
            </p>
            <p>
              Kami mengutamakan kebersihan, wangi yang nyaman, dan hasil lipatan
              yang rapi — dengan harga yang jelas dihitung per kilogram.
            </p>
            <ul className="check-list">
              <li>
                <Icon name="check" size={17} /> Harga jelas Rp5.000 per kg
              </li>
              <li>
                <Icon name="check" size={17} /> Pemesanan langsung lewat WhatsApp
              </li>
              <li>
                <Icon name="check" size={17} /> Lokasi dekat di Bulusan, Tembalang
              </li>
            </ul>
            <Link className="text-link" to="/tentang">
              Kenali Berkah Laundry
              <Icon name="arrow" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            kicker="Kenapa Berkah"
            title="Urusan cuci, dibuat sederhana."
            lede="Tidak perlu paket rumit atau aplikasi baru. Yang penting cucian bersih, harga jelas, dan prosesnya mudah."
          />
          <div className="feature-grid">
            {features.map((feature, index) => (
              <article className="feature-card" key={feature.title}>
                <span className="feature-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="feature-icon">
                  <Icon name={feature.icon} size={22} />
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section price-section" id="harga">
        <div className="container">
          <div className="price-band">
            <div className="price-band-copy">
              <span className="kicker kicker--light">Harga</span>
              <h2>
                Rp5.000 per kg.
                <br />
                <em>Titik.</em>
              </h2>
              <p>
                Hitungannya sederhana: berat cucian dikali Rp5.000. Tidak ada
                paket berbelit, tidak ada biaya aplikasi.
              </p>
              <p className="price-band-note">
                Berat ditimbang saat serah terima. Konfirmasi tarif terbaru
                lewat WhatsApp sebelum mengantar.
              </p>
              <Link className="text-link text-link--light" to="/harga">
                Lihat detail harga
                <Icon name="arrow" size={17} />
              </Link>
            </div>

            <div className="price-card">
              <span className="price-label">Cuci kiloan</span>
              <div className="price-row">
                <span className="price-currency">Rp</span>
                <span className="price-number">5.000</span>
                <span className="price-unit">/ kg</span>
              </div>
              <ul className="price-list">
                <li>
                  <Icon name="check" size={17} /> Harga per kilogram
                </li>
                <li>
                  <Icon name="check" size={17} /> Pesan langsung via WhatsApp
                </li>
                <li>
                  <Icon name="check" size={17} /> Lokasi di Bulusan, Tembalang
                </li>
              </ul>
              <WhatsAppButton className="price-cta" label="Pesan sekarang" />
              <p className="price-card-note">
                Tarif dapat berubah. Tanyakan harga terbaru saat memesan.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft" id="ulasan">
        <div className="container">
          <SectionHead
            kicker="Ulasan pelanggan"
            title="Kata mereka yang sudah mencuci."
            lede="Pengalaman pelanggan di Berkah Laundry, dari wangi dan lipatan sampai kemudahan pesan lewat WhatsApp."
            action={
              <div className="rating-badge">
                <strong>{averageRatingLabel}</strong>
                <span>
                  <Stars rating={averageRating} size={14} />
                  <small>dari {reviewCount} ulasan</small>
                </span>
              </div>
            }
          />
          <div className="review-grid review-grid--3">
            {reviews.slice(0, 3).map((review, index) => (
              <ReviewCard key={review.name} review={review} index={index} />
            ))}
          </div>
          <div className="section-foot">
            <Link className="btn btn--outline" to="/ulasan">
              Lihat semua ulasan
              <Icon name="arrow" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="kontak">
        <div className="container contact-grid">
          <div className="contact-copy">
            <span className="kicker">Kontak &amp; lokasi</span>
            <h2>Mampir atau chat dulu, sama-sama boleh.</h2>
            <p>
              Pemesanan hanya melalui WhatsApp. Tanya stok waktu, tarif, atau
              arah ke lokasi — kami bantu jawab.
            </p>
            <ContactDetails />
            <p className="contact-note">
              Pemesanan hanya melalui WhatsApp. Tidak perlu membuat akun atau
              mengunduh aplikasi.
            </p>
          </div>
          <MapEmbed />
        </div>
      </section>

      <CtaBanner
        title={
          <>
            Cucian menumpuk?
            <br />
            <em>Serahkan saja.</em>
          </>
        }
        lede="Satu chat, satu kilo, satu urusan yang beres. Berkah Laundry siap membantu."
      />
    </>
  )
}
