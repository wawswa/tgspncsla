import { createFileRoute } from '@tanstack/react-router'
import { CtaBanner } from '../components/CtaBanner'
import { PageHero } from '../components/PageHero'
import { ReviewCard } from '../components/ReviewCard'
import { Stars } from '../components/Stars'
import {
  averageRating,
  averageRatingLabel,
  reviewCount,
  reviews,
} from '../data/reviews'
import { usePageMeta } from '../hooks/usePageMeta'

export const Route = createFileRoute('/ulasan')({
  component: UlasanPage,
})

function UlasanPage() {
  usePageMeta(
    'Ulasan Pelanggan',
    'Baca ulasan pelanggan Berkah Laundry tentang hasil cucian, wangi, lipatan, dan kemudahan pesan via WhatsApp.',
  )

  return (
    <>
      <PageHero
        kicker="Ulasan pelanggan"
        title={
          <>
            Cerita mereka,
            <br />
            <em>bukan sekadar bintang.</em>
          </>
        }
        lede="Pakaian bersih dan wangi memang wajib. Tapi pengalaman pesan yang mudah juga sama pentingnya. Ini kata pelanggan kami."
      />

      <section className="section page-first-section">
        <div className="container">
          <div className="rating-summary">
            <div className="rating-score">
              <strong>{averageRatingLabel}</strong>
              <span>/ 5</span>
            </div>
            <div className="rating-summary-copy">
              <Stars rating={averageRating} size={20} />
              <p>Rata-rata dari {reviewCount} ulasan pelanggan Berkah Laundry.</p>
            </div>
            <p className="rating-summary-note">
              Cucian bersih, wangi, rapi — plus pesan lewat WhatsApp tanpa ribet.
            </p>
          </div>

          <div className="review-grid">
            {reviews.map((review, index) => (
              <ReviewCard key={review.name} review={review} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title={
          <>
            Mau jadi pelanggan
            <br />
            <em>berikutnya?</em>
          </>
        }
        lede="Coba satu kilo dulu. Kalau cocok, tinggal jadikan Berkah Laundry langgananmu."
      />
    </>
  )
}
