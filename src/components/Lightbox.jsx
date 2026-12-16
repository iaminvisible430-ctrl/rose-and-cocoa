import { useEffect } from 'react'
import SmartImage from './SmartImage.jsx'

export default function Lightbox({ product, onClose, onAdd }) {
  useEffect(() => {
    if (!product) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [product, onClose])

  if (!product) return null

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div className="lightbox__panel glow-frame" onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn lightbox__close" onClick={onClose} aria-label="Close preview">
          ✕
        </button>
        <SmartImage src={product.image} alt={product.name} className="lightbox__img" />
        <div className="lightbox__body">
          <span className="eyebrow">{product.category}</span>
          <h3>{product.name}</h3>
          <p>{product.blurb}</p>
          <p className="lightbox__price">${product.price}</p>
          <button
            className="btn btn--primary"
            onClick={() => {
              onAdd(product)
              onClose()
            }}
          >
            Add to bag
          </button>
        </div>
      </div>
    </div>
  )
}
