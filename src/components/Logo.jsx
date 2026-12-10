import { logoFiles } from '../data/site.js'

export default function Logo({ light = false }) {
  if (logoFiles) {
    return <img className="logo-img" src={light ? logoFiles.light : logoFiles.dark} alt="Formetal, tecnología en metales" />
  }
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <svg className="logo__mark" viewBox="0 0 48 48" aria-hidden="true">
        <path
          d="M24 3.5l3.6 4.4 5.5-1.6 1.2 5.6 5.6 1.2-1.6 5.5 4.4 3.6-4.4 3.6 1.6 5.5-5.6 1.2-1.2 5.6-5.5-1.6L24 44.5l-3.6-4.4-5.5 1.6-1.2-5.6-5.6-1.2 1.6-5.5L5.3 24l4.4-3.6-1.6-5.5 5.6-1.2 1.2-5.6 5.5 1.6z"
          fill="currentColor"
        />
        <circle cx="24" cy="24" r="8" className="logo__hole" />
      </svg>
      <span className="logo__text">
        <span className="logo__word">
          <span>FOR</span>
          <span className="logo__metal">METAL</span>
        </span>
        <span className="logo__tag">Tecnología en metales</span>
      </span>
    </span>
  )
}
