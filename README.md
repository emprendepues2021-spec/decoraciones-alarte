# Decoraciones Alarte — sitio web

Sitio estático de una sola página, sin compilación ni dependencias. Conserva la estructura existente, la galería de proyectos, los videos, el formulario y la ubicación.

## Archivos principales

- `index.html`: landing page, SEO, galería, videos, formulario y ubicación.
- `styles.css`: diseño responsive, identidad visual y animaciones con soporte para `prefers-reduced-motion`.
- `script.js`: menú móvil, filtros y lightbox, formulario de WhatsApp, enlaces de Maps y animaciones.
- `config.js`: número de WhatsApp, dirección y enlaces de Maps.
- `assets/`: logo horizontal oficial, isotipo para favicon, fotografías y videos.
- `robots.txt` y `sitemap.xml`: apuntan a `https://decoraciones-alarte.pages.dev/`.

El formulario abre WhatsApp con los datos ingresados; no los almacena en el sitio.

## Fotografías y videos

La galería utiliza 20 fotografías seleccionadas de productos y servicios, organizadas en cinco filtros. Los archivos originales se conservan en `../material-alarte-originales/`. El sitio conserva cuatro videos con controles y sin reproducción automática.

## Publicación estática

El directorio publicable es la carpeta que contiene este `README.md` e `index.html`. No requiere comando de compilación. Si esta carpeta es la raíz del repositorio, usa `.` como directorio de salida en Cloudflare Pages; si queda dentro de un repositorio mayor, usa `Entrega_Colaborador_Decoraciones_Alarte`. La URL gratuita termina en `pages.dev`.

Los documentos originales, incluido el catálogo PDF, permanecen fuera del directorio publicable en `../material-alarte-originales/`.
