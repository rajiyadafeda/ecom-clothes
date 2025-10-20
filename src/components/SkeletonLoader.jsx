import React from 'react'

export const SkeletonCard = () => (
  <div className="card skeleton-card">
    <div className="skeleton skeleton-image" style={{ height: '200px', borderRadius: '0.5rem 0.5rem 0 0' }} />
    <div className="card-content" style={{ padding: '1rem' }}>
      <div className="skeleton skeleton-text" style={{ height: '1.5rem', width: '70%', marginBottom: '0.5rem' }} />
      <div className="skeleton skeleton-text" style={{ height: '1rem', width: '40%', marginBottom: '1rem' }} />
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <div className="skeleton skeleton-button" style={{ height: '2.5rem', flex: 1 }} />
        <div className="skeleton skeleton-button" style={{ height: '2.5rem', flex: 1 }} />
      </div>
    </div>
  </div>
)

export const SkeletonProductGrid = ({ count = 8 }) => (
  <div className="grid">
    {[...Array(count)].map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
)

export const SkeletonProductDetail = () => (
  <div className="container" style={{ padding: '2rem 0' }}>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
      <div className="skeleton skeleton-image" style={{ height: '400px', borderRadius: '0.5rem' }} />
      <div>
        <div className="skeleton skeleton-text" style={{ height: '2rem', width: '80%', marginBottom: '1rem' }} />
        <div className="skeleton skeleton-text" style={{ height: '1.5rem', width: '30%', marginBottom: '1rem' }} />
        <div className="skeleton skeleton-text" style={{ height: '1rem', width: '100%', marginBottom: '0.5rem' }} />
        <div className="skeleton skeleton-text" style={{ height: '1rem', width: '100%', marginBottom: '0.5rem' }} />
        <div className="skeleton skeleton-text" style={{ height: '1rem', width: '80%', marginBottom: '2rem' }} />
        <div className="skeleton skeleton-button" style={{ height: '3rem', width: '200px' }} />
      </div>
    </div>
  </div>
)
