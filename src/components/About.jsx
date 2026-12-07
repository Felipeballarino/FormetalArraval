import { img, steps } from '../data/site.js'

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
          <img src={img.full('568907cc')} alt="Armado de la viga de un puente grúa en el taller de Formetal" loading="lazy" />
          <figcaption>Armado de un puente grúa en nuestro taller</figcaption>
        </figure>
      </div>

      <div className="container">
        <h3 className="h3 about__steps-title">Nuestra forma de trabajar</h3>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step__num" aria-hidden="true">{i + 1}</span>
              <h4 className="step__title">{s.title}</h4>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
