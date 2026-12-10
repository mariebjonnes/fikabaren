import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import products from '../src/data/products.js'
import { latestReviews, scoreProducts } from '../src/utils/recommendations.js'

const reviewsFile = new URL('../src/data/reviews.json', import.meta.url)
const reviews = JSON.parse(readFileSync(reviewsFile, 'utf8'))
const scoredProducts = scoreProducts(products, reviews)

const outputDir = new URL('../src/data/generated/', import.meta.url)
const productDir = new URL('products/', outputDir)
mkdirSync(productDir, { recursive: true })

const home = {
  favorites: scoredProducts.slice(0, 6),
  reviewCount: reviews.length,
  latestReviews: latestReviews(reviews, 3),
}
writeFileSync(new URL('home.json', outputDir), JSON.stringify(home, null, 2))

for (const product of scoredProducts) {
  const productReviews = reviews.filter((r) => r.productId === product.id)
  const data = {
    reviewCount: product.count,
    avg: product.avg,
    latestReviews: latestReviews(productReviews, 5),
  }
  writeFileSync(
    new URL(`${product.id}.json`, productDir),
    JSON.stringify(data, null, 2),
  )
}
