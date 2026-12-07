import { Check } from 'lucide-react'
import { img, services } from '../data/site.js'

export default function Services({ onShowWorks }) {
  return (
    <section id="servicios" className="section services">
      <div className="container">
        <header className="section__head">
          <h2 className="h2">Servicios</h2>
          <p>Resolvemos el proyecto completo o la etapa que necesites: diseño, piezas, estructura o montaje.</p>
        </header>

        <div className="services__list">
          {services.map((s, i) => (
            <article id={s.id} key={s.id} className={`service ${i % 2 ? 'service--flip' : ''}`}>
              <div className="service__media">
                <img src={img.full(s.image)} alt={s.alt} loading="lazy" />
              </div>
              <div className="service__body">
                <h3 className="h3">{s.title}</h3>
                <p>{s.text}</p>
                <ul className="service__points">
                  {s.points.map((p) => (
                    <li key={p}>
                      <Check size={18} aria-hidden="true" /> {p}
                    </li>
                  ))}
                </ul>
                <button type="button" className="link-btn" onClick={() => onShowWorks(s.filter)}>
                  Ver trabajos de {s.title.toLowerCase()}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
