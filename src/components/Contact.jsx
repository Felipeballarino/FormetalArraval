import { useState } from 'react'
import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react'
import { contact } from '../data/site.js'

const empty = { nombre: '', empresa: '', contacto: '', mensaje: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState('')

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: undefined })
  }

  const validate = () => {
    const er = {}
    if (!form.nombre.trim()) er.nombre = 'Escribí tu nombre.'
    if (!form.contacto.trim()) er.contacto = 'Dejanos un email o teléfono para responderte.'
    if (form.mensaje.trim().length < 10) er.mensaje = 'Contanos un poco más del proyecto (mínimo 10 caracteres).'
    setErrors(er)
    if (Object.keys(er).length) {
      document.getElementById(`f-${Object.keys(er)[0]}`)?.focus()
      return false
    }
    return true
  }

  const body = () =>
    `Hola Formetal, soy ${form.nombre}${form.empresa ? ` de ${form.empresa}` : ''}.\n\n${form.mensaje}\n\nContacto: ${form.contacto}`

  const send = (channel) => {
    if (!validate()) return
    if (channel === 'whatsapp') {
      window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(body())}`, '_blank', 'noopener')
      setSent('Abrimos WhatsApp con tu mensaje listo. Solo falta tocar enviar.')
    } else {
      const subject = `Consulta desde la web${form.empresa ? ` · ${form.empresa}` : ''}`
      window.location.href = `mailto:${contact.emailComercial}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body())}`
      setSent('Abrimos tu correo con el mensaje listo. Solo falta tocar enviar.')
    }
  }

  return (
    <section id="contacto" className="contact">
      <div className="contact__band">
        <div className="container contact__band-inner">
          <h2 className="contact__title">¿Tenés un proyecto en mente?</h2>
          <p>
            Ponemos nuestra experiencia y capacidad metalmecánica al servicio de tus necesidades industriales.
            Contactanos para conversar sobre tu próximo proyecto y evaluar juntos la solución más adecuada.
          </p>
        </div>
      </div>

      <div className="container contact__grid">
        <form className="form" noValidate onSubmit={(e) => { e.preventDefault(); send('whatsapp') }}>
          <h3 className="h3">Escribinos</h3>
          <div className="form__row">
            <Field id="nombre" label="Nombre" value={form.nombre} onChange={update} error={errors.nombre} autoComplete="name" />
            <Field id="empresa" label="Empresa (opcional)" value={form.empresa} onChange={update} autoComplete="organization" />
          </div>
          <Field id="contacto" label="Email o teléfono" value={form.contacto} onChange={update} error={errors.contacto} autoComplete="email" />
          <Field id="mensaje" label="¿Qué necesitás?" value={form.mensaje} onChange={update} error={errors.mensaje} textarea
            placeholder="Ej.: necesitamos una plataforma con escalera para acceder a una prensa, 3 m de altura." />
          <div className="form__actions">
            <button type="submit" className="btn btn--primary">
              <MessageCircle size={18} aria-hidden="true" /> Enviar por WhatsApp
            </button>
            <button type="button" className="btn btn--outline" onClick={() => send('email')}>
              <Mail size={18} aria-hidden="true" /> Enviar por email
            </button>
          </div>
          <p className="form__status" role="status">{sent}</p>
        </form>

        <aside className="contact__info" aria-label="Datos de contacto">
          <ul className="info">
            <li>
              <Phone aria-hidden="true" />
              <div>
                <span className="info__label">Teléfono y WhatsApp</span>
                <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
              </div>
            </li>
            <li>
              <Mail aria-hidden="true" />
              <div>
                <span className="info__label">Contacto comercial</span>
                <a href={`mailto:${contact.emailComercial}`}>{contact.emailComercial}</a>
                <a href={`mailto:${contact.emailGeneral}`}>{contact.emailGeneral}</a>
              </div>
            </li>
            <li>
              <MapPin aria-hidden="true" />
              <div>
                <span className="info__label">Taller</span>
                <span>{contact.address}</span>
                <span>{contact.city}</span>
              </div>
            </li>
          </ul>
          <div className="map">
            <iframe
              title="Ubicación de Formetal en el mapa"
              src={`https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </aside>
      </div>
    </section>
  )
}

function Field({ id, label, error, textarea, ...props }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label htmlFor={`f-${id}`}>{label}</label>
      <Tag
        id={`f-${id}`}
        name={id}
        rows={textarea ? 5 : undefined}
        aria-invalid={!!error}
        aria-describedby={error ? `e-${id}` : undefined}
        {...props}
      />
      {error && <span className="field__error" id={`e-${id}`}>{error}</span>}
    </div>
  )
}
