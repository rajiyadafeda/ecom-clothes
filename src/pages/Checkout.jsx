import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { cartAPI, orderAPI } from '../services/api'

const Checkout = ({ cart, clearCart, user }) => {
  const navigate = useNavigate()
  const [cartItems, setCartItems] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [shippingAddress, setShippingAddress] = useState('')
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }

    const fetchCartItems = async () => {
      try {
        const response = await cartAPI.get()
        setCartItems(response.data.items)
        setTotal(response.data.total)
      } catch (err) {
        setError('Failed to load cart')
        console.error('Error fetching cart:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchCartItems()
  }, [user, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!shippingAddress.trim()) {
      alert('Please enter a shipping address')
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      const response = await orderAPI.create(shippingAddress)
      
      if (response.data.success) {
        clearCart()
        alert(`Order placed successfully! Order ID: ${response.data.order_id}`)
        navigate('/')
      } else {
        setError(response.data.message || 'Failed to place order')
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order')
      console.error('Error placing order:', err)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="loading">Loading checkout...</div>
  if (error) return <div className="error">{error}</div>

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Checkout</h1>
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          backgroundColor: 'var(--bg-primary)',
          borderRadius: '0.5rem',
          boxShadow: 'var(--shadow)'
        }}>
          <h2 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            Your cart is empty
          </h2>
          <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
            Add some products to proceed with checkout!
          </p>
          <button 
            className="btn btn-primary btn-lg"
            onClick={() => navigate('/products')}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Checkout</h1>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '3rem',
        alignItems: 'start'
      }}>
        <div>
          <h2 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>
            Shipping Information
          </h2>
          
          <form onSubmit={handleSubmit} style={{
            backgroundColor: 'var(--bg-primary)',
            padding: '1.5rem',
            borderRadius: '0.5rem',
            boxShadow: 'var(--shadow)'
          }}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontWeight: '500',
                color: 'var(--text-primary)'
              }}>
                Shipping Address *
              </label>
              <textarea
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                placeholder="Enter your complete shipping address..."
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid var(--border-color)',
                  borderRadius: '0.375rem',
                  fontSize: '1rem',
                  minHeight: '100px',
                  resize: 'vertical'
                }}
              />
            </div>
            
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={submitting}
              style={{ width: '100%' }}
            >
              {submitting ? 'Placing Order...' : `Place Order - ₹${total.toFixed(2)}`}
            </button>
          </form>
        </div>
        
        <div>
          <h2 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>
            Order Summary
          </h2>
          
          <div style={{
            backgroundColor: 'var(--bg-primary)',
            padding: '1.5rem',
            borderRadius: '0.5rem',
            boxShadow: 'var(--shadow)'
          }}>
            {cartItems.map(item => (
              <div key={item.product_id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.5rem 0',
                borderBottom: '1px solid var(--border-color)'
              }}>
                <div>
                  <h4 style={{ color: 'var(--text-primary)' }}>{item.name}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    ₹{item.price.toFixed(2)} × {item.qty}
                  </p>
                </div>
                <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>
                  ₹{item.subtotal.toFixed(2)}
                </span>
              </div>
            ))}
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem 0',
              borderTop: '2px solid var(--border-color)',
              marginTop: '1rem'
            }}>
              <span style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                color: 'var(--text-primary)'
              }}>
                Total
              </span>
              <span style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                color: 'var(--primary-color)'
              }}>
                ₹{total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
