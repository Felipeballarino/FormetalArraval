import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { img } from '../data/site.js'

export default function Lightbox({ items, index, onIndex, onClose, catLabel }) {
  const closeRef = useRef(null)
  const touch = useRef(null)
  const item = items[index]
  const prev = () => onIndex((index - 1 + items.length) % items.length)
  const next = () => onIndex((index + 1) % items.length)

  useEffect(() => {
    const last = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      last?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return
        const dx = e.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)()
        touch.current = null
      }}
    >
      <button ref={closeRef} className="lightbox__close" onClick={onClose} aria-label="Cerrar">
        <X />
      </button>
      <button className="lightbox__nav lightbox__nav--prev" onClick={prev} aria-label="Foto anterior">
        <ChevronLeft size={32} />
      </button>
      <figure className="lightbox__figure">
        <img key={item.id} src={img.full(item.id)} alt={item.title} />
        <figcaption>
          <span className="tile__cat">{catLabel[item.cat]}</span>
          <span>{item.title}</span>
          <span className="lightbox__count">
            {index + 1} / {items.length}
          </span>
        </figcaption>
      </figure>
      <button className="lightbox__nav lightbox__nav--next" onClick={next} aria-label="Foto siguiente">
        <ChevronRight size={32} />
      </button>
    </div>
  )
}
