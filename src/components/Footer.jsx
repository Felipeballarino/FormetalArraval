import Logo from './Logo.jsx'
import { contact, nav } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <Logo light />
          <p className="footer__tagline">Ingeniería, desarrollo y soluciones para la industria.</p>
        </div>
        <nav aria-label="Pie de página">
          <ul className="footer__nav">
            {nav.map((n) => (
              <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="footer__contact">
          <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
          <a href={`mailto:${contact.emailGeneral}`}>{contact.emailGeneral}</a>
          <span>{contact.address}, {contact.city}</span>
        </div>
      </div>
      <div className="container footer__legal">
        <span>© {new Date().getFullYear()} Formetal. Todos los derechos reservados.</span>
      </div>
    </footer>
  )
}
