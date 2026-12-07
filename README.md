# Decoraciones Alarte — sitio web

Sitio estático de una sola página, en español, adaptable a computadores y celulares. Conserva las fotografías, videos y secciones del proyecto original; no requiere instalación de dependencias ni un paso de compilación.

## Archivos principales

- `index.html`: landing page, metadatos, portafolio, videos, formulario y ubicación.
- `styles.css`: identidad visual, diseño adaptable y animaciones con soporte para `prefers-reduced-motion`.
- `script.js`: menú móvil, Intersection Observer, formulario de WhatsApp y actualización de enlaces de contacto.
- `config.js`: teléfono de WhatsApp, dirección y enlaces de Google Maps en un solo lugar.
- `assets/`: logos, fotografías y videos originales.
- `robots.txt` y `sitemap.xml`: directivas básicas para rastreo e indexación.

El formulario no guarda información en el sitio. Al enviarlo, abre WhatsApp con el nombre, el producto y la descripción para que la persona revise y envíe el mensaje.

## Publicar gratis en Cloudflare Pages con GitHub

El directorio publicable es `Entrega_Colaborador_Decoraciones_Alarte/`: allí está `index.html` en la raíz y también `assets/`, `styles.css`, `script.js`, `config.js`, `robots.txt` y `sitemap.xml`. No hay compilación ni dependencias que instalar.

1. Sube el contenido de ese directorio a la raíz de un repositorio de GitHub, o conserva la carpeta y selecciona su ruta como **Root directory** al configurar Pages.
2. En Cloudflare, abre **Workers & Pages → Create application → Pages → Connect to Git** y autoriza la conexión con GitHub.
3. Selecciona el repositorio y la rama de producción (por ejemplo, `main`).
4. Deja vacío **Build command**. Usa **Build output directory** `.`. Si el repositorio contiene la carpeta del proyecto dentro de otra carpeta, indica `Entrega_Colaborador_Decoraciones_Alarte` como **Root directory**; el output sigue siendo `.` relativo a esa raíz.
5. Guarda la configuración y espera el despliegue. Cloudflare asignará el subdominio gratuito `*.pages.dev` según el nombre disponible que elijas para el proyecto. No se necesita comprar ni configurar un dominio.

La carpeta de trabajo recibida no contiene un repositorio Git (`.git`) ni se ha conectado a GitHub. El paso de crear/subir el repositorio y autorizarlo en Cloudflare debe hacerse en las cuentas del propietario.

## Canonical y mapa del sitio

Se conserva el canonical que ya venía en el proyecto: `https://www.decoracionesalarte.com/`. No se ha cambiado para aparentar un dominio propio ni se ha configurado un dominio de pago. Antes de publicar, confirma que ese dominio es realmente el preferido por la empresa; si se utilizará solo el subdominio gratuito de Pages, actualiza el canonical, `og:url`, `og:image` y las URL del sitemap/robots al hostname `pages.dev` que Cloudflare asigne, después de crearlo. El título, descripción y Open Graph están en `index.html`.

## Configuración de contacto y ubicación

Actualiza `config.js` si cambia el teléfono, la dirección o los enlaces de Maps. El número de WhatsApp actual es `573108970782`; el formulario crea un mensaje con el nombre, producto y descripción elegidos. El enlace de Maps es el compartido por la empresa y el iframe conserva el `src` oficial suministrado.
