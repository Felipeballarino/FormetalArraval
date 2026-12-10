import { DraftingCompass, Factory, Handshake } from 'lucide-react'
import { img, steps, workshop } from '../data/site.js'

const icons = { desarrollo: DraftingCompass, fabricacion: Factory, compromiso: Handshake }

export default function About() {
  return (
    <section id="empresa" className="section about">
      <div className="container about__grid">
        <div className="about__copy">
          <h2 className="h2">Quiénes somos</h2>
          <p className="about__lead">
            En Formetal transformamos necesidades industriales en soluciones metalmecánicas, integrando ingeniería,
            desarrollo y fabricación para dar respuesta a los requerimientos de cada proyecto.
          </p>
          <p>
            Trabajamos con un enfoque orientado a la precisión, la funcionalidad y la calidad, buscando aportar
            soluciones que acompañen los objetivos productivos de nuestros clientes.
          </p>
          <blockquote className="about__goal">
            <p>
              Nuestro objetivo es ser un aliado estratégico para la industria, con soluciones metalmecánicas que
              acompañen su crecimiento y desarrollo.
            </p>
          </blockquote>
        </div>

        <figure className="about__photo">
          <img src={img.full('taller-interior')} alt="Interior del taller de Formetal con máquinas y puente grúa" loading="lazy" />
          <figcaption>Nuestro taller en Rosario</figcaption>
        </figure>
      </div>

      <div className="container">
        <ul className="workshop" aria-label="Fotos del taller">
          {workshop.map((w) => (
            <li key={w.id}><img src={img.full(w.id)} alt={w.alt} loading="lazy" /></li>
          ))}
        </ul>
        <h3 className="h3 about__steps-title">Nuestra forma de trabajar</h3>
        <ol className="steps">
          {steps.map((s) => {
            const Icon = icons[s.icon]
            return (
            <li key={s.title} className="step">
              <span className="step__icon" aria-hidden="true"><Icon /></span>
              <h4 className="step__title">{s.title}</h4>
              <p>{s.text}</p>
            </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
