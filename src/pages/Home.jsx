import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { productAPI } from '../services/api'

const ProductCard = ({ product, addToCart }) => {
  const [loading, setLoading] = useState(false)

  const handleAddToCart = async () => {
    setLoading(true)
    try {
      await addToCart(product.id, 1)
    } catch (error) {
      console.error('Error adding to cart:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <img 
        src={product.image_url || '/placeholder-clothing.svg'} 
        alt={product.name}
        onError={(e) => {
          e.target.src = '/placeholder-clothing.svg'
        }}
      />
      <div className="card-content">
        <h3>{product.name}</h3>
        <p>₹{product.price.toFixed(2)}</p>
        <div className="card-actions">
          <button 
            className="btn btn-primary"
            onClick={handleAddToCart}
            disabled={loading}
          >
            {loading ? 'Adding...' : 'Add to Cart'}
          </button>
          <Link 
            to={`/product/${product.id}`} 
            className="btn btn-secondary"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}

const Home = ({ addToCart }) => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productAPI.getAll()
        setProducts(response.data.slice(0, 8)) // Show only 8 featured products
      } catch (err) {
        setError('Failed to load products')
        console.error('Error fetching products:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  if (loading) return <div className="loading">Loading featured products...</div>
  if (error) return <div className="error">{error}</div>

  return (
    <div className="container">
      <h1 style={{ 
        textAlign: 'center', 
        marginBottom: '2rem',
        fontSize: '2.5rem',
        fontWeight: 'bold',
        color: 'var(--text-primary)'
      }}>
        Featured Products
      </h1>
      
      <div className="grid">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            addToCart={addToCart}
          />
        ))}
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <Link to="/products" className="btn btn-primary btn-lg">
          View All Products
        </Link>
      </div>
    </div>
  )
}

export default Home
