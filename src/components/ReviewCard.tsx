import type { Review } from '../data/reviews'
import { Stars } from './Stars'

type ReviewCardProps = {
  review: Review
  index: number
}

export function ReviewCard({ review, index }: ReviewCardProps) {
  const initials = review.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')

  return (
    <figure className="review-card">
      <div className="review-top">
        <Stars rating={review.rating} />
        <span className="review-area">{review.area}</span>
      </div>
      <blockquote>“{review.quote}”</blockquote>
      <figcaption className="review-author">
        <span className={`avatar avatar--${(index % 4) + 1}`} aria-hidden="true">
          {initials}
        </span>
        <span className="review-author-copy">
          <strong>{review.name}</strong>
          <small>Pelanggan Berkah Laundry</small>
        </span>
      </figcaption>
    </figure>
  )
}
