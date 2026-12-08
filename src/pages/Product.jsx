import { Link, useParams } from 'react-router-dom'
import find from 'lodash/find'
import filter from 'lodash/filter'
import orderBy from 'lodash/orderBy'
import round from 'lodash/round'
import meanBy from 'lodash/meanBy'
import sampleSize from 'lodash/sampleSize'
import products, { categories } from '../data/products'
import useReviews from '../hooks/useReviews'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import { useMemo } from 'react'
import ReviewList from '../components/ReviewList'
import ProductCard from '../components/ProductCard'
import Icon from '../components/Icon'

export default function Product() {
  const { id } = useParams()
  const { add } = useCart()
  const product = find(products, { id })
  const reviews = useReviews()
  const related = useMemo(
    () =>
      product
        ? sampleSize(
            filter(
              products,
              (p) => p.category === product.category && p.id !== id,
            ),
            3,
          )
        : [],
    [id],
  )

  if (!product) {
    return (
      <div className="page">
        <div className="page-title">Produkten hittades inte</div>
        <Link to="/meny">Tillbaka till menyn</Link>
      </div>
    )
  }

  const productReviews = orderBy(
    filter(reviews, { productId: id }),
    ['date'],
    ['desc'],
  )
  const avg = round(meanBy(productReviews, 'rating'), 1)

  return (
    <div className="page">
      <Link to="/meny" className="back">
        <Icon name="ArrowLeft" size={16} /> Tillbaka
      </Link>
      <div className="product">
        <img
          src={product.image}
          alt={product.name}
          className="product-img"
          width="1200"
          height="900"
        />
        <div className="product-info">
          <div className="page-title">{product.name}</div>
          <div className="muted">
            {categories[product.category]} ·{' '}
            {reviews
              ? `★ ${avg} (${productReviews.length} omdömen)`
              : 'Laddar omdömen...'}
          </div>
          <p className="product-desc">{product.description}</p>
          <div className="price big">{formatPrice(product.price)}</div>
          {product.allergens.length > 0 && (
            <p className="allergens">
              Innehåller: {product.allergens.join(', ')}
            </p>
          )}
          <div className="btn btn-primary" onClick={() => add(product.id)}>
            <Icon name="ShoppingBag" size={18} /> Lägg i varukorgen
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="section">
          <h5>Du kanske också gillar</h5>
          <div className="grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      <div className="section">
        <h5>Omdömen</h5>
        <ReviewList reviews={productReviews.slice(0, 5)} />
      </div>
    </div>
  )
}
