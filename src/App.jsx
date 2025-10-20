import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import { WishlistProvider } from './contexts/WishlistContext'
import { ToastProvider } from './contexts/ToastContext'
import Header from './components/Header'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Register from './pages/Register'
import Wishlist from './pages/Wishlist'
import './App.css'

function App() {
  const [cart, setCart] = useState({})
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  const addToCart = (productId, quantity = 1) => {
    setCart(prevCart => {
      const newCart = {
        ...prevCart,
        [productId]: (prevCart[productId] || 0) + quantity
      }
      localStorage.setItem('cart', JSON.stringify(newCart))
      return newCart
    })
  }

  const updateCart = (productId, quantity) => {
    setCart(prevCart => {
      const newCart = { ...prevCart }
      if (quantity <= 0) {
        delete newCart[productId]
      } else {
        newCart[productId] = quantity
      }
      localStorage.setItem('cart', JSON.stringify(newCart))
      return newCart
    })
  }

  const clearCart = () => {
    setCart({})
    localStorage.removeItem('cart')
  }

  return (
    <ThemeProvider>
      <WishlistProvider>
        <ToastProvider>
          <div className="App">
            <Header cart={cart} user={user} setUser={setUser} />
            <main>
              <Routes>
                <Route path="/" element={<Home addToCart={addToCart} />} />
                <Route path="/products" element={<Products addToCart={addToCart} />} />
                <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
                <Route path="/cart" element={<Cart cart={cart} updateCart={updateCart} />} />
                <Route path="/checkout" element={<Checkout cart={cart} clearCart={clearCart} user={user} />} />
                <Route path="/login" element={<Login setUser={setUser} />} />
                <Route path="/register" element={<Register setUser={setUser} />} />
                <Route path="/wishlist" element={<Wishlist addToCart={addToCart} />} />
              </Routes>
            </main>
          </div>
        </ToastProvider>
      </WishlistProvider>
    </ThemeProvider>
  )
}

export default App
