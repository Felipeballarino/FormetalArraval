# Formetal · sitio web

Sitio de una sola página hecho con React + Vite para Formetal (Rosario, Santa Fe).

## Cómo correrlo

```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # genera la versión final en /dist
npm run preview  # sirve /dist para revisarla
```

La carpeta `dist/` se puede subir tal cual a cualquier hosting estático (Netlify, Vercel, Hostinger, cPanel, etc.).

## Dónde editar

| Qué | Archivo |
| --- | --- |
| Teléfono, emails, dirección, WhatsApp | `src/data/site.js` → `contact` |
| Textos de servicios y "Nuestra forma de trabajar" | `src/data/site.js` → `services`, `steps` |
| Proyectos de "Del diseño a la planta" (pares diseño 3D / terminado) | `src/data/site.js` → `projects` |
| Fotos de portada | `src/data/site.js` → `heroSlides` |
| Galería de trabajos (título y categoría de cada foto) | `src/data/gallery.js` |
| Colores y tipografías | `src/index.css` (variables en `:root`; el grosor del texto se cambia en `--text-weight`) |
| Logo original | `src/data/site.js` → `logoFiles` (archivos en `public/logo/`) |
| Video de portada | `src/data/site.js` → `heroVideo` (archivo en `public/video/`) |

## Fotos

Las fotos están en `public/img/` en formato WebP, en dos tamaños:

- `full/` (hasta 1800 px) para portada, servicios y la vista ampliada.
- `thumb/` (hasta 720 px) para la grilla.

Cada foto se referencia por su id (nombre del archivo sin extensión). Para sumar una foto nueva, guardala en ambas carpetas con el mismo nombre y agregala a `src/data/gallery.js` con su categoría: `fab` (Fabricación), `est` (Estructuras), `ing` (Ingeniería 3D), `mec` (Mecanizado) o `ple` (Chapa y plegado).

## Formulario de contacto

No necesita servidor: arma el mensaje y lo abre en WhatsApp o en el cliente de correo del visitante. Si más adelante quieren recibir los mensajes directo, se puede conectar a un servicio como Formspree o EmailJS en `src/components/Contact.jsx`.
