import axios from 'axios'

const API_BASE_URL = '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const productAPI = {
  getAll: (query = '', category = '') => {
    const params = new URLSearchParams()
    if (query) params.set('q', query)
    if (category) params.set('category', category)
    return api.get(`/products?${params.toString()}`)
  },
  
  getById: (id) => {
    return api.get(`/products/${id}`)
  }
}

export const cartAPI = {
  add: (productId, quantity = 1) => {
    return api.post('/cart/add', { product_id: productId, qty: quantity })
  },
  
  update: (productId, quantity) => {
    return api.post('/cart/update', { product_id: productId, qty: quantity })
  },
  
  get: () => {
    return api.get('/cart')
  }
}

export const authAPI = {
  login: (username, password) => {
    return api.post('/auth/login', { username, password })
  },
  
  register: (username, email, password) => {
    return api.post('/auth/register', { username, email, password })
  },
  
  logout: () => {
    return api.post('/auth/logout')
  }
}

export const orderAPI = {
  create: (shippingAddress) => {
    return api.post('/orders', { shipping_address: shippingAddress })
  }
}

export default api
