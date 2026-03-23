import { useEffect, useState } from 'react'

import { fetchCategories } from '../api/ecommerce'

export default function Services() {
  const [categories, setCategories] = useState([])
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
        if (!alive) return
        setError('Could not load services.')
      } finally {
        if (alive) setLoading(false)
      }
    })()
    return () => {
      alive = false
    }
  }, [])

  return (
    <main className="container page">
      <h1>Services</h1>
      <p className="muted">
        These are sample service areas powered by the same free product categories API.
      </p>

      {loading ? (
        <div className="loading">Loading services...</div>
      ) : error ? (
        <div className="alert">{error}</div>
      ) : (
        <section className="services-grid" aria-label="Service categories">
          {categories.map((c) => (
            <div key={c} className="service-card">
              <div className="service-title">{c}</div>
              <div className="service-desc">
                Premium support for {c.toLowerCase()} purchases and delivery updates.
              </div>
              <div className="service-badge">API-backed</div>
            </div>
          ))}
        </section>
      )}
    </main>
  )
}

