import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus } from 'lucide-react'
import { cartAPI } from '../services/api'

const Cart = ({ cart, updateCart }) => {
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [total, setTotal] = useState(0)

  useEffect(() => {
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
  }, [])

  const handleQuantityChange = async (productId, newQuantity) => {
    try {
      await cartAPI.update(productId, newQuantity)
      updateCart(productId, newQuantity)
      
      // Update local state
      setCartItems(prev => 
        prev.map(item => 
          item.product_id === productId 
            ? { ...item, qty: newQuantity, subtotal: item.price * newQuantity }
            : item
        ).filter(item => item.qty > 0)
      )
      
      // Recalculate total
      const updatedItems = cartItems.map(item => 
        item.product_id === productId 
          ? { ...item, qty: newQuantity, subtotal: item.price * newQuantity }
          : item
      ).filter(item => item.qty > 0)
      
      setTotal(updatedItems.reduce((sum, item) => sum + item.subtotal, 0))
    } catch (error) {
      console.error('Error updating cart:', error)
      alert('Failed to update cart')
    }
  }

  const handleRemoveItem = async (productId) => {
    await handleQuantityChange(productId, 0)
  }

  if (loading) return <div className="loading">Loading cart...</div>
  if (error) return <div className="error">{error}</div>

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Shopping Cart</h1>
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
            Add some products to get started!
          </p>
          <Link to="/products" className="btn btn-primary btn-lg">
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Shopping Cart</h1>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '2rem',
        alignItems: 'start'
      }}>
        <div>
          {cartItems.map(item => (
            <div key={item.product_id} style={{
              display: 'flex',
              gap: '1rem',
              padding: '1rem',
              backgroundColor: 'var(--bg-primary)',
              borderRadius: '0.5rem',
              boxShadow: 'var(--shadow)',
              marginBottom: '1rem'
            }}>
              <img 
                src={item.image_url || '/placeholder-clothing.svg'} 
                alt={item.name}
                style={{
                  width: '100px',
                  height: '100px',
                  objectFit: 'cover',
                  borderRadius: '0.375rem'
                }}
                onError={(e) => {
                  e.target.src = '/placeholder-clothing.svg'
                }}
              />
              
              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                  {item.name}
                </h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  ₹{item.price.toFixed(2)} each
                </p>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleQuantityChange(item.product_id, item.qty - 1)}
                      disabled={item.qty <= 1}
                    >
                      <Minus size={16} />
                    </button>
                    
                    <span style={{
                      padding: '0.5rem 1rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '0.375rem',
                      minWidth: '50px',
                      textAlign: 'center'
                    }}>
                      {item.qty}
                    </span>
                    
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleQuantityChange(item.product_id, item.qty + 1)}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleRemoveItem(item.product_id)}
                    style={{ color: '#dc2626' }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              
              <div style={{
                textAlign: 'right',
                minWidth: '100px'
              }}>
                <p style={{
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  color: 'var(--text-primary)'
                }}>
                  ₹{item.subtotal.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div style={{
          backgroundColor: 'var(--bg-primary)',
          padding: '1.5rem',
          borderRadius: '0.5rem',
          boxShadow: 'var(--shadow)',
          height: 'fit-content'
        }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>
            Order Summary
          </h3>
          
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '1rem',
            color: 'var(--text-secondary)'
          }}>
            <span>Items ({cartItems.reduce((sum, item) => sum + item.qty, 0)})</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '1.5rem',
            fontSize: '1.125rem',
            fontWeight: '600',
            color: 'var(--text-primary)'
          }}>
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          
          <Link 
            to="/checkout" 
            className="btn btn-primary btn-lg"
            style={{ width: '100%', textAlign: 'center' }}
          >
            Proceed to Checkout
          </Link>
          
          <Link 
            to="/products" 
            className="btn btn-secondary"
            style={{ width: '100%', textAlign: 'center', marginTop: '0.5rem' }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Cart
