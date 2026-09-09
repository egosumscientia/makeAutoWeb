# makeAutoWeb

Sitio estático de makeAutomatic enfocado en automatización, electrónica, firmware, software e integración de sistemas físicos.

- `index.html`: landing comercial para explicar problemas de medición, monitoreo, retrofit, automatización e integración hardware/software.
- `lab/`: demos, prototipos y exploraciones técnicas locales, aisladas y sin dependencias AWS.

## Estructura

- `css/`: hojas modulares por capas (`tokens`, `base`, `layout`, `components`, `utilities`).
- `js/core/`: comportamiento mínimo compartido.
- `js/components/`: inicializadores de páginas y demos.
- `js/services/`: lógica local de simulación.
- `data/`: snapshots JSON de referencia para escenarios locales.

## Criterios del refactor

- Sin `cloud-demo`.
- Sin llamadas a AWS.
- Home orientado a sistemas físicos, con Cloud como capacidad secundaria.
- Lab presentado como evidencia técnica, no como casos comerciales.
- Sin dependencias externas obligatorias para la interfaz.

## Uso

Abre el proyecto con cualquier servidor estático local y navega entre:

- `/index.html`
- `/lab/index.html`

## Contacto

- WhatsApp: `+57 302 550 7916`
- Email: `operaciones@makeautomatic.com`
