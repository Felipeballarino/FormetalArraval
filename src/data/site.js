// Datos del sitio: contacto, servicios y proyectos.
// Para cambiar un teléfono, email o texto, editá este archivo.

export const contact = {
  phoneDisplay: '+54 341 687 8662',
  phoneHref: 'tel:+543416878662',
  whatsapp: '5493416878662',
  emailComercial: 'admformetal@gmail.com',
  emailGeneral: 'formetalrosario@gmail.com',
  address: 'H. de la Quintana 2735 C',
  city: 'Rosario, Santa Fe',
  mapQuery: 'H. de la Quintana 2735, Rosario, Santa Fe, Argentina',
}

export const nav = [
  { id: 'empresa', label: 'Empresa' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'proyectos', label: 'Del diseño a la planta' },
  { id: 'trabajos', label: 'Trabajos' },
  { id: 'contacto', label: 'Contacto' },
]

// Portada: si hay video, se muestra el video; si no, rotan las fotos de heroSlides.
// Para usar el video de dron: copiá el MP4 a public/video/ y completá src y poster.
export const heroVideo = { src: '/video/taller-dron.mp4', poster: '/img/full/taller-fachada.webp' }

export const heroSlides = ['099bdcf2', 'a54364b4', '48b77847', '5a1b19fb', 'fd03cf6b']

// Logo original: cuando esté, guardalo en public/logo/ y completá las rutas.
// light = versión para fondos oscuros (header y footer).
export const logoFiles = { light: '/logo/formetal-blanco.svg', dark: '/logo/formetal-color.svg' }

export const services = [
  {
    id: 'ingenieria',
    title: 'Ingeniería y desarrollo',
    text: 'Convertimos ideas y necesidades industriales en soluciones concretas. Desarrollamos proyectos a medida, combinando ingeniería, diseño y conocimiento técnico para dar respuesta a cada desafío.',
    points: ['Modelado 3D y planos de fabricación', 'Análisis de tensiones antes de fabricar', 'Layouts de planta y equipos especiales'],
    image: '26f63290',
    alt: 'Análisis de tensiones por elementos finitos de un rack',
    filter: 'ing',
  },
  {
    id: 'mecanizado',
    title: 'Mecanizado',
    text: 'Fabricamos piezas mecanizadas según los requerimientos técnicos de cada proyecto, buscando exactitud dimensional, terminaciones de calidad y confiabilidad en cada componente.',
    points: ['Ejes, piñones y bujes a medida', 'Moldes y piezas de reposición', 'Control dimensional en cada pieza'],
    image: '06debaea',
    alt: 'Control con comparador de un piñón mecanizado en el torno',
    filter: 'mec',
  },
  {
    id: 'estructuras',
    title: 'Armado de estructuras',
    text: 'Desarrollamos y ejecutamos el armado de estructuras metálicas, integrando precisión técnica, solidez y calidad en cada etapa del proceso, con soluciones adaptadas a cada aplicación industrial.',
    points: ['Plataformas, pasarelas y escaleras', 'Salas y cerramientos industriales', 'Montaje en la planta del cliente'],
    image: 'fd03cf6b',
    alt: 'Plataforma elevada con barandas amarillas sobre una prensa',
    filter: 'est',
  },
  {
    id: 'plegado',
    title: 'Plegado',
    text: 'Plegados de chapa con precisión y uniformidad, transformando cada pieza según las especificaciones del proyecto. Logramos geometrías exactas y terminaciones adaptadas a cada aplicación.',
    points: ['Acero inoxidable y chapa galvanizada', 'Tolvas, canaletas y conductos', 'Transiciones y piezas con brida'],
    image: '98b46cea',
    alt: 'Conductos y codos de chapa galvanizada en el taller',
    filter: 'ple',
  },
]

export const steps = [
  { icon: 'desarrollo', title: 'Desarrollo', text: 'Analizamos cada necesidad y la llevamos a un diseño que se puede fabricar.' },
  { icon: 'fabricacion', title: 'Fabricación', text: 'Convertimos los diseños en piezas, equipos y estructuras en nuestro taller.' },
  { icon: 'compromiso', title: 'Compromiso', text: 'Acompañamos cada proyecto hasta que queda funcionando en tu planta.' },
]

export const projects = [
  {
    title: 'Carro porta-chapas para prensa',
    text: 'Carro motorizado sobre rieles que alimenta la prensa con paquetes de chapa, con tablero de comando y sujeciones regulables.',
    design: 'ff1a21e0',
    real: '099bdcf2',
  },
  {
    title: 'Eje lineal con transmisión por correa',
    text: 'Eje con guías lineales y carro para un sistema de manipulación. Diseñado, mecanizado y armado completo en el taller.',
    design: 'a44e9fdb',
    real: '2e8a2a17',
  },
  {
    title: 'Volteador de piezas',
    text: 'Equipo que gira las piezas y las deposita sobre el camino de rodillos de la línea.',
    design: '2d766f76',
    real: '7ba579f7',
  },
  {
    title: 'Rack cantilever para bobinas',
    text: 'Estructura verificada por cálculo antes de fabricarse, para almacenar bobinas de forma ordenada y segura.',
    design: 'f288b649',
    real: 'a65d756f',
  },
  {
    title: 'Puente grúa',
    text: 'Viga principal y testeros con motorreductor, del modelo 3D al armado en el taller.',
    design: '2ba5948c',
    real: '568907cc',
  },
  {
    title: 'Plataforma con escalera marinera',
    text: 'Acceso elevado a equipos de producción, con barandas y escalera con jaula de seguridad.',
    design: 'a07f6514',
    real: '42e3b315',
  },
]

export const categories = [
  { id: 'all', label: 'Todos' },
  { id: 'fab', label: 'Fabricación' },
  { id: 'est', label: 'Estructuras' },
  { id: 'ing', label: 'Ingeniería 3D' },
  { id: 'mec', label: 'Mecanizado' },
  { id: 'ple', label: 'Chapa y plegado' },
]

export const img = {
  full: (id) => `/img/full/${id}.webp`,
  thumb: (id) => `/img/thumb/${id}.webp`,
}

// Fotos del taller sacadas del video de dron
export const workshop = [
  { id: 'taller-fachada', alt: 'Fachada del taller de Formetal en H. de la Quintana 2735' },
  { id: 'taller-ingreso', alt: 'Ingreso al taller con el portón abierto' },
  { id: 'taller-laser', alt: 'Sector de corte láser y plegado dentro del taller' },
]
