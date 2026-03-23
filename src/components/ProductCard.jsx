export default function ProductCard({ product }) {
  const price = typeof product?.price === 'number' ? product.price.toFixed(2) : ''

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>

      <div className="product-body">
        <h3 className="product-title" title={product.title}>
          {product.title}
        </h3>

        <div className="product-meta">
          <span className="product-price">${price}</span>
          <span className="product-rating">
            Rating: {product.rating?.rate ?? '-'} ({product.rating?.count ?? 0})
          </span>
        </div>
      </div>
    </article>
  )
}

