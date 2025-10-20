import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, User, Search, Moon, Sun, Heart } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'
import { useWishlist } from '../contexts/WishlistContext'

const Header = ({ cart, user, setUser }) => {
  const cartItemCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0)
  const { isDark, toggleTheme } = useTheme()
  const { wishlist } = useWishlist()

  return (
    <header style={{
      backgroundColor: 'var(--bg-primary)',
      borderBottom: '1px solid var(--border-color)',
      padding: '1rem 0',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <Link to="/" style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: 'var(--primary-color)',
            textDecoration: 'none'
          }}>
            Ecom Clothes
          </Link>
          
          <nav style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem'
          }}>
            <Link to="/products" style={{
              color: 'var(--text-primary)',
              textDecoration: 'none',
              fontWeight: '500'
            }}>
              Products
            </Link>
            
            <Link to="/cart" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'var(--text-primary)',
              textDecoration: 'none',
              fontWeight: '500',
              position: 'relative'
            }}>
              <ShoppingCart size={20} />
              {cartItemCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  backgroundColor: 'var(--primary-color)',
                  color: 'white',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 'bold'
                }}>
                  {cartItemCount}
                </span>
              )}
            </Link>

            <Link to="/wishlist" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'var(--text-primary)',
              textDecoration: 'none',
              fontWeight: '500',
              position: 'relative'
            }}>
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 'bold'
                }}>
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              onClick={toggleTheme}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                color: 'var(--text-primary)',
                transition: 'transform 0.2s'
              }}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            {user ? (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <span style={{ color: 'var(--text-secondary)' }}>
                  Welcome, {user.username}
                </span>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setUser(null)}
                >
                  Logout
                </button>
              </div>
            ) : (
              <div style={{
                display: 'flex',
                gap: '0.5rem'
              }}>
                <Link to="/login" className="btn btn-secondary btn-sm">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm">
                  Register
                </Link>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
