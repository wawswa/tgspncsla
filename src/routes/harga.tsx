import { createFileRoute, Link } from '@tanstack/react-router'
import { CtaBanner } from '../components/CtaBanner'
import { Icon } from '../components/Icon'
import { PageHero } from '../components/PageHero'
import { SectionHead } from '../components/SectionHead'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { usePageMeta } from '../hooks/usePageMeta'
import { site } from '../lib/site'

export const Route = createFileRoute('/harga')({
  component: HargaPage,
})

const notes = [
  {
    title: 'Dihitung per kilogram',
    body: 'berat cucian dikalikan Rp5.000. Tidak ada paket tambahan yang bikin bingung.',
  },
  {
    title: 'Ditimbang saat serah terima',
    body: 'kamu bisa melihat langsung proses penimbangan sebelum cucian diproses.',
  },
  {
    title: 'Konfirmasi tarif lewat WhatsApp',
    body: 'tanyakan harga terbaru sebelum mengantar. Kami balas langsung dari chat.',
  },
]

const steps = [
  {
    title: 'Chat WhatsApp',
    body: `Sapa kami di ${site.phoneDisplay}, sebutkan perkiraan berat cucian dan kapan ingin mengantarnya.`,
  },
  {
    title: 'Antar cucian',
    body: 'Datang ke Jl. Gondang Timur IV No.60, Bulusan. Cucian ditimbang bersama sebelum diproses.',
  },
  {
    title: 'Ambil hasilnya',
    body: 'Kami kabari lewat WhatsApp saat cucian sudah siap. Tinggal datang dan ambil.',
  },
]

function HargaPage() {
  usePageMeta(
    'Harga Laundry Rp5.000 per kg',
    'Harga Berkah Laundry Rp5.000 per kilogram. Berat ditimbang saat serah terima. Pesan via WhatsApp 0858-6876-1436.',
  )

  return (
    <>
      <PageHero
        kicker="Harga"
        title={
          <>
            Rp5.000 per kg.
            <br />
            <em>Sesederhana itu.</em>
          </>
        }
        lede="Satu tarif untuk cuci kiloan. Berat ditimbang saat serah terima, lalu dikalikan Rp5.000. Tidak perlu menebak-nebak."
      />

      <section className="section page-first-section">
        <div className="container price-page-grid">
          <div className="price-card price-card--page">
            <span className="price-label">Cuci kiloan</span>
            <div className="price-row">
              <span className="price-currency">Rp</span>
              <span className="price-number">5.000</span>
              <span className="price-unit">/ kg</span>
            </div>
            <p className="price-card-lede">
              Harga per kilogram, dihitung dari berat cucianmu.
            </p>
            <ul className="price-list">
              <li>
                <Icon name="check" size={17} /> Pesan langsung lewat WhatsApp
              </li>
              <li>
                <Icon name="check" size={17} /> Ditimbang saat serah terima
              </li>
              <li>
                <Icon name="check" size={17} /> Lokasi di Bulusan, Tembalang
              </li>
            </ul>
            <WhatsAppButton className="price-cta" label="Pesan via WhatsApp" />
            <p className="price-card-note">
              Tarif dapat berubah. Konfirmasi harga terbaru saat memesan.
            </p>
          </div>

          <div className="price-details">
            <span className="kicker">Yang perlu diketahui</span>
            <h2>Hitung sendiri, bayar sesuai berat.</h2>
            <p>
              Kami menjaga harga tetap mudah dipahami. Contohnya, cucian 3 kg
              dihitung 3 × Rp5.000 = Rp15.000. Berat akhir ditentukan saat
              penimbangan di lokasi.
            </p>
            <div className="note-list">
              {notes.map((note) => (
                <div className="note-item" key={note.title}>
                  <span className="note-icon">
                    <Icon name="check" size={16} />
                  </span>
                  <p>
                    <strong>{note.title}</strong> — {note.body}
                  </p>
                </div>
              ))}
            </div>
            <p className="inline-note">
              Ada pertanyaan lain?{' '}
              <Link className="text-link" to="/kontak">
                Lihat FAQ di halaman kontak
                <Icon name="arrow" size={16} />
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead
            kicker="Cara pesan"
            title="Tiga langkah, selesai."
            lede="Tidak perlu membuat akun atau mengunduh aplikasi. Semua diurus lewat WhatsApp."
          />
          <div className="steps-grid">
            {steps.map((step, index) => (
              <article className="step-card" key={step.title}>
                <span className="step-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title={
          <>
            Sudah tahu beratnya?
            <br />
            <em>Langsung chat saja.</em>
          </>
        }
        lede="Sebutkan perkiraan berat dan waktu antar. Kami bantu siapkan jadwalnya."
        label="Mulai pesan via WhatsApp"
      />
    </>
  )
}
