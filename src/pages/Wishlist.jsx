import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, Trash2 } from 'lucide-react'
import { useWishlist } from '../contexts/WishlistContext'
import { useToast } from '../contexts/ToastContext'
import { productAPI } from '../services/api'
import { SkeletonProductGrid } from '../components/SkeletonLoader'

const Wishlist = ({ addToCart }) => {
  const { wishlist, removeFromWishlist } = useWishlist()
  const { showToast } = useToast()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchWishlistProducts = async () => {
      if (wishlist.length === 0) {
        setProducts([])
        setLoading(false)
        return
      }

      setLoading(true)
      try {
        const promises = wishlist.map(id => productAPI.getById(id))
        const responses = await Promise.all(promises)
        setProducts(responses.map(r => r.data))
      } catch (error) {
        console.error('Error fetching wishlist products:', error)
        showToast('Failed to load wishlist items', 'error')
      } finally {
        setLoading(false)
      }
    }

    fetchWishlistProducts()
  }, [wishlist, showToast])

  const handleAddToCart = async (productId) => {
    try {
      await addToCart(productId, 1)
      showToast('Added to cart!', 'success')
    } catch (error) {
      showToast('Failed to add to cart', 'error')
    }
  }

  const handleRemove = (productId) => {
    removeFromWishlist(productId)
    showToast('Removed from wishlist', 'info')
  }

  if (loading) {
    return (
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>My Wishlist</h1>
        <SkeletonProductGrid count={wishlist.length || 4} />
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="container">
        <div style={{
          textAlign: 'center',
          padding: '4rem 2rem',
          color: 'var(--text-secondary)'
        }}>
          <Heart size={64} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
          <h2 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>
            Your Wishlist is Empty
          </h2>
          <p style={{ marginBottom: '2rem' }}>
            Start adding items you love to your wishlist!
          </p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <h1 style={{ 
        textAlign: 'center', 
        marginBottom: '2rem',
        fontSize: '2.5rem',
        fontWeight: 'bold',
        color: 'var(--text-primary)'
      }}>
        My Wishlist
        <span style={{ 
          fontSize: '1.5rem', 
          color: 'var(--text-secondary)', 
          marginLeft: '0.5rem' 
        }}>
          ({products.length} {products.length === 1 ? 'item' : 'items'})
        </span>
      </h1>

      <div className="grid">
        {products.map(product => (
          <div key={product.id} className="card">
            <div style={{ position: 'relative' }}>
              <img 
                src={product.image_url || '/placeholder-clothing.svg'} 
                alt={product.name}
                onError={(e) => {
                  e.target.src = '/placeholder-clothing.svg'
                }}
              />
              <button
                onClick={() => handleRemove(product.id)}
                style={{
                  position: 'absolute',
                  top: '0.5rem',
                  right: '0.5rem',
                  background: 'rgba(0, 0, 0, 0.6)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: 'white',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.8)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(0, 0, 0, 0.6)'}
                title="Remove from wishlist"
              >
                <Trash2 size={18} />
              </button>
            </div>
            <div className="card-content">
              <h3>{product.name}</h3>
              <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
                ₹{product.price.toFixed(2)}
              </p>
              <div className="card-actions" style={{ marginTop: '1rem' }}>
                <button 
                  className="btn btn-primary"
                  onClick={() => handleAddToCart(product.id)}
                  style={{ flex: 1 }}
                >
                  <ShoppingCart size={18} style={{ marginRight: '0.5rem' }} />
                  Add to Cart
                </button>
                <Link 
                  to={`/product/${product.id}`} 
                  className="btn btn-secondary"
                  style={{ flex: 1 }}
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Wishlist
