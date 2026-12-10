import { useEffect, useState } from 'react'

export default function useReviews(productId) {
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (!productId) return
    import(`../data/generated/products/${productId}.json`).then((m) =>
      setResult({ productId, data: m.default }),
    )
  }, [productId])

  return result && result.productId === productId ? result.data : null
}
