import React from 'react'

const PriceFilter = ({ minPrice, maxPrice, onMinChange, onMaxChange }) => {
  return (
    <div style={{
      display: 'flex',
      gap: '1rem',
      alignItems: 'center',
      padding: '1rem',
      backgroundColor: 'var(--bg-secondary)',
      borderRadius: '0.5rem',
      flexWrap: 'wrap'
    }}>
      <label style={{ color: 'var(--text-primary)', fontWeight: '500' }}>
        Price Range:
      </label>
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <input
          type="number"
          placeholder="Min"
          value={minPrice}
          onChange={(e) => onMinChange(e.target.value)}
          style={{
            padding: '0.5rem',
            border: '1px solid var(--border-color)',
            borderRadius: '0.375rem',
            width: '100px',
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-primary)'
          }}
        />
        <span style={{ color: 'var(--text-secondary)' }}>—</span>
        <input
          type="number"
          placeholder="Max"
          value={maxPrice}
          onChange={(e) => onMaxChange(e.target.value)}
          style={{
            padding: '0.5rem',
            border: '1px solid var(--border-color)',
            borderRadius: '0.375rem',
            width: '100px',
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-primary)'
          }}
        />
      </div>
    </div>
  )
}

export default PriceFilter
