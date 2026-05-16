import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const normalizeProduct = (product) => ({
  ...product,
  id: product._id || product.id,
  price: Number(product.price || 0),
  colors: product.colors || [],
  sizes: product.sizes || [],
  isNew: Boolean(product.isNew || product.createdAt)
})

export const getProducts = async () => {
  const response = await axios.get(`${API_URL}/api/products`)
  return response.data.map(normalizeProduct)
}

export const getProductById = async (id) => {
  const response = await axios.get(`${API_URL}/api/products/${id}`)
  return normalizeProduct(response.data)
}

export const getNewProducts = async () => {
  const products = await getProducts()
  const markedNew = products.filter(product => product.isNew)
  return markedNew.length ? markedNew : products.slice(0, 8)
}
