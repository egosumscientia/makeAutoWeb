# makeAutoWeb

Sitio estático de makeAutomatic: landing comercial y laboratorio de demos locales.

- `index.html`: landing de tecnología propia, robótica industrial DONSIN, empresa y contacto.
- `lab/`: demos, prototipos y exploraciones técnicas locales, aisladas y sin dependencias AWS.

## Estructura

- `css/landing/`: capas modulares de la landing (`tokens`, `base`, `layout`, `components`, `utilities`).
- `css/landing.css`: importa las capas de la landing.
- `css/styles.css` y sus capas: estilos compartidos por el laboratorio.
- `js/core/`: comportamiento mínimo compartido (navegación y año).
- `js/components/`: inicializadores de páginas y demos.
- `js/services/`: lógica local de simulación.
- `data/`: snapshots JSON de referencia para escenarios locales.
- `assets/pdf/` y `assets/images/`: recursos comerciales locales.

## Criterios

- Sin `cloud-demo`.
- Sin llamadas a AWS ni servicios cloud.
- Home orientado a tecnología propia y robótica industrial.
- Lab presentado como evidencia técnica, no como casos comerciales.
- Sin frameworks ni dependencias externas obligatorias.
- El laboratorio se mantiene separado de la página comercial.

## Uso

Abre el proyecto con cualquier servidor estático local y navega entre:

- `/index.html`
- `/lab/index.html`

## Contacto

- WhatsApp: `+57 302 550 7916`
- Email: `operaciones@makeautomatic.com`
- Medellín, Antioquia, Colombia
