import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import products from '../src/data/products.js'
import { latestReviews, scoreProducts } from '../src/utils/recommendations.js'

const reviewsFile = new URL('../src/data/reviews.json', import.meta.url)
const reviews = JSON.parse(readFileSync(reviewsFile, 'utf8'))

const home = {
  favorites: scoreProducts(products, reviews).slice(0, 6),
  reviewCount: reviews.length,
  latestReviews: latestReviews(reviews, 3),
}

const outputDir = new URL('../src/data/generated/', import.meta.url)
mkdirSync(outputDir, { recursive: true })
writeFileSync(new URL('home.json', outputDir), JSON.stringify(home, null, 2))
