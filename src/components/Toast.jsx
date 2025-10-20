import React, { useEffect } from 'react'
import { X, CheckCircle, AlertCircle, Info, XCircle } from 'lucide-react'

const Toast = ({ message, type = 'info', onClose }) => {
  const icons = {
    success: <CheckCircle size={20} />,
    error: <XCircle size={20} />,
    warning: <AlertCircle size={20} />,
    info: <Info size={20} />
  }

  const colors = {
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
    info: '#3b82f6'
  }

  return (
    <div style={{
      backgroundColor: 'var(--bg-secondary)',
      border: `2px solid ${colors[type]}`,
      borderRadius: '0.5rem',
      padding: '1rem',
      minWidth: '300px',
      maxWidth: '400px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      animation: 'slideIn 0.3s ease-out'
    }}>
      <div style={{ color: colors[type], flexShrink: 0 }}>
        {icons[type]}
      </div>
      <div style={{ flex: 1, color: 'var(--text-primary)', fontSize: '0.9rem' }}>
        {message}
      </div>
      <button
        onClick={onClose}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--text-secondary)',
          cursor: 'pointer',
          padding: '0.25rem',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <X size={18} />
      </button>
    </div>
  )
}

export default Toast
