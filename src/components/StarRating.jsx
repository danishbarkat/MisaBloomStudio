import './StarRating.css'

export default function StarRating({ rating = 0, reviewCount = 0, className = '' }) {
  if (!rating) return null

  const stars = [1, 2, 3, 4, 5]

  return (
    <div className={`star-rating ${className}`} aria-label={`Rated ${rating} out of 5`}>
      {stars.map((n) => {
        const fillPercent = Math.max(0, Math.min(1, rating - (n - 1))) * 100
        return (
          <span key={n} className="star-rating-star">
            <span className="star-rating-empty">★</span>
            <span className="star-rating-filled" style={{ width: `${fillPercent}%` }}>★</span>
          </span>
        )
      })}
      {reviewCount > 0 && <span className="star-rating-count">({reviewCount})</span>}
    </div>
  )
}
