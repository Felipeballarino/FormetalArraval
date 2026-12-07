import { useEffect, useMemo, useState } from 'react'
import { gallery } from '../data/gallery.js'
import { categories, img } from '../data/site.js'
import Lightbox from './Lightbox.jsx'

const PAGE = 12
const catLabel = Object.fromEntries(categories.map((c) => [c.id, c.label]))

export default function Gallery({ filter, onFilterChange }) {
  const [visible, setVisible] = useState(PAGE)
  const [open, setOpen] = useState(null)

  const items = useMemo(() => (filter === 'all' ? gallery : gallery.filter((g) => g.cat === filter)), [filter])
  const counts = useMemo(() => {
    const c = { all: gallery.length }
    gallery.forEach((g) => (c[g.cat] = (c[g.cat] || 0) + 1))
    return c
  }, [])

  useEffect(() => setVisible(PAGE), [filter])

  const shown = items.slice(0, visible)

  return (
    <section id="trabajos" className="section gallery">
      <div className="container">
        <header className="section__head">
          <h2 className="h2">Trabajos realizados</h2>
          <p>Equipos, estructuras y piezas que fabricamos e instalamos. Tocá una foto para verla en grande.</p>
        </header>

        <div className="filters" role="group" aria-label="Filtrar trabajos">
          {categories.map((c) => (
            <button
              key={c.id}
              className={`filter ${filter === c.id ? 'is-on' : ''}`}
              aria-pressed={filter === c.id}
              onClick={() => onFilterChange(c.id)}
            >
              {c.label} <span className="filter__count">{counts[c.id]}</span>
            </button>
          ))}
        </div>

        <ul className="masonry">
          {shown.map((g, i) => (
            <li key={g.id} className="masonry__item">
              <button className="tile" onClick={() => setOpen(i)} aria-label={`Ampliar: ${g.title}`}>
                <img
                  src={img.thumb(g.id)}
                  alt=""
                  width={g.w}
                  height={g.h}
                  loading="lazy"
                  decoding="async"
                />
                <span className="tile__info">
                  <span className="tile__cat">{catLabel[g.cat]}</span>
                  <span className="tile__title">{g.title}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {visible < items.length && (
          <div className="gallery__more">
            <button className="btn btn--outline" onClick={() => setVisible((v) => v + PAGE)}>
              Mostrar más trabajos ({items.length - visible} restantes)
            </button>
          </div>
        )}
      </div>

      {open !== null && (
        <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} catLabel={catLabel} />
      )}
    </section>
  )
}
