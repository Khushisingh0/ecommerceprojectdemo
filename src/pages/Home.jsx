import { useEffect, useMemo, useState } from 'react'

import { fetchCategories, fetchProducts } from '../api/ecommerce'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        const cats = await fetchCategories()
        if (!alive) return
        setCategories(cats || [])
      } catch (e) {
        // Non-critical: home can still show all products.
        if (alive) setError('Could not load categories.')
      }
    })()

    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError('')

    ;(async () => {
      try {
        const list = await fetchProducts(selectedCategory || undefined)
        if (!alive) return
        setProducts(list || [])
      } catch (e) {
        if (!alive) return
        setError('Could not load products. Please try again.')
      } finally {
        if (alive) setLoading(false)
      }
    })()

    return () => {
      alive = false
    }
  }, [selectedCategory])

  const categoryOptions = useMemo(() => {
    return [{ value: '', label: 'All categories' }, ...categories.map((c) => ({ value: c, label: c }))]
  }, [categories])

  return (
    <main className="container page">
      <section className="page-hero">
        <div className="page-hero-text">
          <h1>Shop the latest products</h1>
          <p>
            This ecommerce demo loads product data from a free public API (FakeStore) via your own
            Node/Express backend.
          </p>
        </div>

        <div className="filters">
          <label className="label" htmlFor="category">
            Filter by category
          </label>
          <select
            id="category"
            className="select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categoryOptions.map((opt) => (
              <option key={opt.value || 'all'} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </section>

      {error ? <div className="alert">{error}</div> : null}

      {loading ? (
        <div className="loading">Loading products...</div>
      ) : (
        <section className="product-grid" aria-label="Products">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </section>
      )}
    </main>
  )
}

