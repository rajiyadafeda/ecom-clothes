import React, { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { Search, Heart } from 'lucide-react'
import { productAPI } from '../services/api'
import { useWishlist } from '../contexts/WishlistContext'
import { useToast } from '../contexts/ToastContext'
import { SkeletonProductGrid } from '../components/SkeletonLoader'
import PriceFilter from '../components/PriceFilter'

const ProductCard = ({ product, addToCart }) => {
  const [loading, setLoading] = useState(false)
  const { isInWishlist, toggleWishlist } = useWishlist()
  const { showToast } = useToast()
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = async () => {
    setLoading(true)
    try {
      await addToCart(product.id, 1)
      showToast('Added to cart!', 'success')
    } catch (error) {
      console.error('Error adding to cart:', error)
      showToast('Failed to add to cart', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleToggleWishlist = () => {
    toggleWishlist(product.id)
    showToast(
      inWishlist ? 'Removed from wishlist' : 'Added to wishlist',
      inWishlist ? 'info' : 'success'
    )
  }

  return (
    <div className="card">
      <div style={{ position: 'relative' }}>
        <img 
          src={product.image_url || '/placeholder-clothing.svg'} 
          alt={product.name}
          onError={(e) => {
            e.target.src = '/placeholder-clothing.svg'
          }}
        />
        <button
          onClick={handleToggleWishlist}
          style={{
            position: 'absolute',
            top: '0.5rem',
            right: '0.5rem',
            background: inWishlist ? 'rgba(239, 68, 68, 0.9)' : 'rgba(0, 0, 0, 0.6)',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'white',
            transition: 'all 0.2s',
            transform: inWishlist ? 'scale(1.1)' : 'scale(1)'
          }}
          title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={18} fill={inWishlist ? 'white' : 'none'} />
        </button>
      </div>
      <div className="card-content">
        <h3>{product.name}</h3>
        <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
          ₹{product.price.toFixed(2)}
        </p>
        {product.stock !== undefined && (
          <p style={{ 
            fontSize: '0.875rem', 
            color: product.stock > 0 ? 'var(--text-secondary)' : '#ef4444',
            marginTop: '0.25rem'
          }}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>
        )}
        <div className="card-actions">
          <button 
            className="btn btn-primary"
            onClick={handleAddToCart}
            disabled={loading || product.stock === 0}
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

const Products = ({ addToCart }) => {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  const categories = ['Tops', 'Outerwear', 'Bottoms', 'General']

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts(searchQuery, selectedCategory)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchQuery, selectedCategory])

  // Client-side price filtering
  useEffect(() => {
    let filtered = products
    
    if (minPrice !== '') {
      filtered = filtered.filter(p => p.price >= parseFloat(minPrice))
    }
    if (maxPrice !== '') {
      filtered = filtered.filter(p => p.price <= parseFloat(maxPrice))
    }
    
    setFilteredProducts(filtered)
  }, [products, minPrice, maxPrice])

  const fetchProducts = async (query = '', category = '') => {
    setLoading(true)
    setError(null)
    try {
      const response = await productAPI.getAll(query, category)
      setProducts(response.data)
      setFilteredProducts(response.data)
    } catch (err) {
      setError('Failed to load products')
      console.error('Error fetching products:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  return (
    <div className="container">
      <h1 style={{ 
        textAlign: 'center', 
        marginBottom: '2rem',
        fontSize: '2.5rem',
        fontWeight: 'bold',
        color: 'var(--text-primary)'
      }}>
        All Products
      </h1>

      <div className="search-bar">
        <div style={{ position: 'relative', flex: 1 }}>
          <Search 
            size={20} 
            style={{
              position: 'absolute',
              left: '0.75rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-secondary)'
            }}
          />
          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>
        
        <select
          className="category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <PriceFilter
        minPrice={minPrice}
        maxPrice={maxPrice}
        onMinChange={setMinPrice}
        onMaxChange={setMaxPrice}
      />

      {loading && <SkeletonProductGrid />}
      {error && <div className="error">{error}</div>}
      
      {!loading && !error && (
        <>
          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
              No products found matching your criteria.
            </div>
          ) : (
            <>
              <div style={{ 
                textAlign: 'center', 
                margin: '1rem 0',
                color: 'var(--text-secondary)'
              }}>
                Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
              </div>
              <div className="grid">
                {filteredProducts.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    addToCart={addToCart}
                  />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}

export default Products
