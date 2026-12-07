import { useRef, useState } from 'react'
import { img, projects } from '../data/site.js'

export default function Projects() {
  const [current, setCurrent] = useState(0)
  const [view, setView] = useState('real')
  const tabsRef = useRef([])
  const p = projects[current]

  const select = (i) => {
    setCurrent(i)
    setView('real')
  }

  const onKeyDown = (e) => {
    const last = projects.length - 1
    let next = null
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = current === last ? 0 : current + 1
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = current === 0 ? last : current - 1
    if (next !== null) {
      e.preventDefault()
      select(next)
      tabsRef.current[next]?.focus()
    }
  }

  return (
    <section id="proyectos" className="section projects">
      <div className="container">
        <header className="section__head section__head--light">
          <h2 className="h2">Del diseño a la planta</h2>
          <p>
            Cada equipo empieza como un modelo 3D. Elegí un proyecto y compará el diseño con el resultado terminado.
          </p>
        </header>

        <div className="projects__layout">
          <div className="projects__tabs" role="tablist" aria-label="Proyectos" aria-orientation="vertical" onKeyDown={onKeyDown}>
            {projects.map((pr, i) => (
              <button
                key={pr.title}
                ref={(el) => (tabsRef.current[i] = el)}
                role="tab"
                id={`ptab-${i}`}
                aria-selected={i === current}
                aria-controls="ppanel"
                tabIndex={i === current ? 0 : -1}
                className={`projects__tab ${i === current ? 'is-on' : ''}`}
                onClick={() => select(i)}
              >
                <img src={img.thumb(pr.real)} alt="" />
                <span>{pr.title}</span>
              </button>
            ))}
          </div>

          <div className="projects__panel" id="ppanel" role="tabpanel" aria-labelledby={`ptab-${current}`}>
            <div className={`compare compare--${view}`}>
              <img
                key={`d-${p.design}`}
                className="compare__img compare__img--design"
                src={img.full(p.design)}
                alt={`Modelo 3D: ${p.title}`}
              />
              <img
                key={`r-${p.real}`}
                className="compare__img compare__img--real"
                src={img.full(p.real)}
                alt={`Terminado: ${p.title}`}
              />
              <div className="compare__switch" role="group" aria-label="Vista">
                <button aria-pressed={view === 'design'} onClick={() => setView('design')}>
                  Diseño 3D
                </button>
                <button aria-pressed={view === 'real'} onClick={() => setView('real')}>
                  Terminado
                </button>
              </div>
            </div>
            <div className="projects__caption">
              <h3 className="h3">{p.title}</h3>
              <p>{p.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
