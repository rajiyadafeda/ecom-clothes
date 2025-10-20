import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { productAPI } from '../services/api'

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [addingToCart, setAddingToCart] = useState(false)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await productAPI.getById(id)
        setProduct(response.data)
      } catch (err) {
        setError('Product not found')
        console.error('Error fetching product:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  const handleAddToCart = async () => {
    setAddingToCart(true)
    try {
      await addToCart(product.id, quantity)
      alert('Product added to cart!')
    } catch (error) {
      console.error('Error adding to cart:', error)
      alert('Failed to add product to cart')
    } finally {
      setAddingToCart(false)
    }
  }

  if (loading) return <div className="loading">Loading product...</div>
  if (error) return <div className="error">{error}</div>
  if (!product) return <div className="error">Product not found</div>

  return (
    <div className="container">
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '3rem',
        alignItems: 'start'
      }}>
        <div>
          <img 
            src={product.image_url || '/placeholder-clothing.svg'} 
            alt={product.name}
            style={{
              width: '100%',
              height: '500px',
              objectFit: 'cover',
              borderRadius: '0.5rem',
              boxShadow: 'var(--shadow-lg)'
            }}
            onError={(e) => {
              e.target.src = '/placeholder-clothing.svg'
            }}
          />
        </div>
        
        <div>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            marginBottom: '1rem',
            color: 'var(--text-primary)'
          }}>
            {product.name}
          </h1>
          
          <p style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            color: 'var(--primary-color)',
            marginBottom: '1rem'
          }}>
            ₹{product.price.toFixed(2)}
          </p>
          
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              Description
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              {product.description || 'No description available.'}
            </p>
          </div>
          
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              Category
            </h3>
            <span style={{
              display: 'inline-block',
              padding: '0.25rem 0.75rem',
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: '0.375rem',
              color: 'var(--text-secondary)',
              fontSize: '0.875rem'
            }}>
              {product.category || 'General'}
            </span>
          </div>
          
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              Stock Available
            </h3>
            <span style={{
              color: product.stock > 0 ? 'var(--primary-color)' : '#dc2626',
              fontWeight: '600'
            }}>
              {product.stock > 0 ? `${product.stock} items` : 'Out of Stock'}
            </span>
          </div>
          
          <div style={{
            display: 'flex',
            gap: '1rem',
            alignItems: 'center',
            marginBottom: '2rem'
          }}>
            <label style={{ fontWeight: '500', color: 'var(--text-primary)' }}>
              Quantity:
            </label>
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              style={{
                width: '80px',
                padding: '0.5rem',
                border: '1px solid var(--border-color)',
                borderRadius: '0.375rem',
                textAlign: 'center'
              }}
            />
          </div>
          
          <button
            className="btn btn-primary btn-lg"
            onClick={handleAddToCart}
            disabled={addingToCart || product.stock <= 0}
            style={{ width: '100%' }}
          >
            {addingToCart ? 'Adding to Cart...' : 
             product.stock <= 0 ? 'Out of Stock' : 
             'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
