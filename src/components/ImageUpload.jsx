import React, { useState } from 'react'
import { Upload, X } from 'lucide-react'

const ImageUpload = ({ onImageUpload, currentImage }) => {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState(currentImage || '')

  const handleFileChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Show preview
    const reader = new FileReader()
    reader.onload = (e) => setPreview(e.target.result)
    reader.readAsDataURL(file)

    // Upload file
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      })

      const result = await response.json()
      
      if (result.success) {
        setPreview(result.image_url)
        onImageUpload(result.image_url)
      } else {
        alert('Upload failed: ' + result.message)
      }
    } catch (error) {
      console.error('Upload error:', error)
      alert('Upload failed')
    } finally {
      setUploading(false)
    }
  }

  const removeImage = () => {
    setPreview('')
    onImageUpload('')
  }

  return (
    <div style={{
      border: '2px dashed var(--border-color)',
      borderRadius: '0.5rem',
      padding: '1rem',
      textAlign: 'center',
      backgroundColor: 'var(--bg-secondary)'
    }}>
      {preview ? (
        <div style={{ position: 'relative' }}>
          <img 
            src={preview} 
            alt="Preview" 
            style={{
              maxWidth: '200px',
              maxHeight: '200px',
              objectFit: 'cover',
              borderRadius: '0.375rem'
            }}
          />
          <button
            onClick={removeImage}
            style={{
              position: 'absolute',
              top: '0.5rem',
              right: '0.5rem',
              background: 'rgba(0,0,0,0.7)',
              color: 'white',
              border: 'none',
              borderRadius: '50%',
              width: '24px',
              height: '24px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <div>
          <Upload size={48} style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }} />
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Click to upload product image
          </p>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={uploading}
            style={{ display: 'none' }}
            id="image-upload"
          />
          <label
            htmlFor="image-upload"
            className="btn btn-primary"
            style={{ cursor: uploading ? 'not-allowed' : 'pointer' }}
          >
            {uploading ? 'Uploading...' : 'Choose Image'}
          </label>
        </div>
      )}
    </div>
  )
}

export default ImageUpload

