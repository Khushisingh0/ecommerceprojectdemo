import { api } from './client'

export async function fetchProducts(category) {
  const res = category
    ? await api.get('/products', { params: { category } })
    : await api.get('/products')
  return res.data.products
}

export async function fetchCategories() {
  const res = await api.get('/categories')
  return res.data.categories
}

export async function fetchProductById(id) {
  const res = await api.get(`/products/${encodeURIComponent(id)}`)
  return res.data.product
}

export async function submitContact({ name, email, message }) {
  const res = await api.post('/contact', { name, email, message })
  return res.data
}

