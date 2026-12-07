import { useEffect, useState } from 'react'

export default function useReviews() {
  const [reviews, setReviews] = useState(null)

  useEffect(() => {
    import('../data/reviews.json').then((m) => setReviews(m.default))
  }, [reviews])
  return reviews
}
