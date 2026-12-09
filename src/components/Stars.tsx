import { Icon } from './Icon'

type StarsProps = {
  rating?: number
  size?: number
}

export function Stars({ rating = 5, size = 15 }: StarsProps) {
  return (
    <span className="stars" role="img" aria-label={`${rating} dari 5 bintang`}>
      {Array.from({ length: 5 }, (_, index) => {
        const fill = Math.min(1, Math.max(0, rating - index))

        return (
          <span className="star" key={index} aria-hidden="true">
            <Icon name="star" size={size} className="star-base" />
            {fill > 0 && (
              <span className="star-overlay" style={{ width: `${fill * 100}%` }}>
                <Icon name="star" size={size} className="star-full" />
              </span>
            )}
          </span>
        )
      })}
    </span>
  )
}
