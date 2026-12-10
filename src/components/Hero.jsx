import { useEffect, useState } from 'react'
import { heroSlides, heroVideo, img, services } from '../data/site.js'

export default function Hero() {
  const [index, setIndex] = useState(0)

  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (heroVideo || reduced) return
    const t = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), 6000)
    return () => clearInterval(t)
  }, [reduced])

  return (
    <section id="inicio" className="hero">
      <div className="hero__media" aria-hidden="true">
        {heroVideo ? (
          reduced ? (
            <img className="hero__video" src={heroVideo.poster} alt="" />
          ) : (
            <video className="hero__video" src={heroVideo.src} poster={heroVideo.poster} autoPlay muted loop playsInline preload="metadata" />
          )
        ) : heroSlides.map((id, i) => (
          <img
            key={id}
            src={img.full(id)}
            alt=""
            className={`hero__slide ${i === index ? 'is-on' : ''}`}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : 'auto'}
          />
        ))}
      </div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="container hero__content">
        <p className="hero__kicker">Metalmecánica industrial en Rosario</p>
        <h1 className="hero__title">
          Precisión que transforma cada diseño en una pieza
        </h1>
        <p className="hero__lead">
          Ingeniería, desarrollo y fabricación de equipos, estructuras y piezas a medida para la industria.
        </p>
        <div className="hero__actions">
          <a href="#contacto" className="btn btn--primary btn--lg">Contanos tu proyecto</a>
          <a href="#trabajos" className="btn btn--ghost btn--lg">Ver trabajos realizados</a>
        </div>
      </div>

      <div className="hero__rail">
        <div className="container hero__rail-inner">
          <ul className="hero__services">
            {services.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ul>
          {!heroVideo && <div className="hero__dots" role="tablist" aria-label="Fotos de portada">
            {heroSlides.map((id, i) => (
              <button
                key={id}
                role="tab"
                aria-selected={i === index}
                aria-label={`Foto ${i + 1} de ${heroSlides.length}`}
                className={i === index ? 'is-on' : ''}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>}
        </div>
      </div>
    </section>
  )
}
