# TALLER PDR — sitio web

Proyecto React + Vite. La home fue reorganizada con una identidad premium, oscura e industrial y una arquitectura comercial de siete secciones:

1. Hero principal.
2. Servicios.
3. Trabajos / comparación antes y después.
4. Proceso de reparación.
5. Por qué elegir el taller.
6. Opiniones (contenedor vacío hasta incorporar reseñas verificadas).
7. Contacto y formulario.

## Configuración comercial obligatoria

En `src/App.jsx`, editar el objeto `BUSINESS` y completar únicamente con datos reales:

- `phoneDisplay`: teléfono que se muestra en pantalla.
- `whatsapp`: número internacional, solo dígitos y con código de país.
- `address`: dirección real del taller.
- `hours`: horarios reales.
- `maps`: URL real de Google Maps.
- `instagram`: URL real del perfil.
- `city`: localidad / zona de atención.

Los campos se dejaron vacíos deliberadamente porque el proyecto de referencia contenía datos de ejemplo. No publicar datos ficticios. Hasta que se complete `whatsapp`, los botones de consulta llevan al formulario y este informa qué dato falta para activar el envío.

## Fotografías y reseñas

- Se conservaron los recursos gráficos locales que ya existían en el proyecto.
- La comparación antes/después usa las dos imágenes enlazadas que ya estaban incorporadas en la plantilla.
- Las demás fotos de la galería están marcadas como referencias visuales; no se presentan como trabajos reales del taller.
- No se inventaron testimonios, nombres ni puntuaciones. La sección de opiniones queda preparada para incorporar reseñas verificadas.

## Funcionalidades

- Navegación sticky con cambio de fondo al hacer scroll.
- Menú responsive para móvil.
- Navegación por anclas y scroll suave.
- Comparador deslizable antes/después.
- Ampliación de imágenes con lightbox y cierre con Escape.
- Formulario que prepara la consulta para WhatsApp una vez configurado el número.
- Animaciones de entrada con IntersectionObserver y fallback de scroll. El contenido permanece visible si la API no está disponible o falla; respeta `prefers-reduced-motion`.
- Páginas de detalle de los tres servicios existentes.

## Desarrollo y despliegue

```bash
npm install
npm run dev
npm run build
```

Vercel: Framework `Vite`, Build Command `npm run build`, Output Directory `dist`.
