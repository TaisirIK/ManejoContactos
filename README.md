# Mi Portafolio

Aplicación de portafolio personal hecha con React. Su objetivo es mostrar proyectos propios con evidencias visuales, código, videos y métricas en una experiencia protegida por inicio de sesión.

## Cómo funciona

La aplicación arranca en una pantalla de acceso. Desde ahí el usuario puede registrarse o iniciar sesión. La autenticación no depende de un backend; se guarda en `localStorage`, así que sirve para demostrar el flujo completo de registro, acceso y sesión activa sin configurar servidor.

Cuando el usuario entra, la app lo lleva al portafolio principal. En esa vista se muestran:

- Un hero con carousel/slider de proyectos destacados.
- Tarjetas con los proyectos personales disponibles.
- Un panel de charts con métricas generales.
- Un footer fijo con información del proyecto.

Cada proyecto tiene un detalle independiente. En esa pantalla se organizan las evidencias en pestañas y acordeones para facilitar la navegación:

- `Resumen`: descripción general, impacto y stack usado.
- `Evidencias`: imágenes, videos, enlaces y cronología.
- `Código`: fragmentos representativos del proyecto.

## Componentes principales

- `Navbar`: muestra navegación, estado de sesión y botón de cerrar sesión.
- `Login`: formulario para iniciar sesión.
- `Register`: formulario para crear una cuenta local.
- `ProtectedRoute`: bloquea acceso a pantallas privadas si no hay sesión.
- `Portfolio`: página principal con carousel, cards y acceso a los proyectos.
- `ProjectDetail`: vista detallada con tabs y accordion.
- `Charts`: resumen visual de métricas con SVG.
- `Footer`: pie de página persistente.

## Datos de ejemplo

Los proyectos visibles en la app están definidos en `src/data/projects.js`. Ahí se carga:

- título, categoría y resumen del proyecto,
- imágenes de evidencia,
- videos embebidos,
- enlaces externos,
- fragmentos de código,
- métricas de finalización, satisfacción y entrega.

## Estructura del proyecto

- `public/index.html`: plantilla HTML base.
- `src/index.js`: punto de entrada de React.
- `src/App.js`: rutas principales de la aplicación.
- `src/contexts/AuthContext.js`: lógica de autenticación local.
- `src/data/projects.js`: contenido de proyectos y evidencias.
- `src/components/`: componentes de interfaz.
- `src/styles.css`: estilos globales y responsive.

## Instalación y ejecución

```bash
npm install
npm start
```

## Flujo de uso

1. Abrir la aplicación.
2. Registrarse con nombre, correo y contraseña.
3. Iniciar sesión con la cuenta creada.
4. Explorar la vista principal del portafolio.
5. Entrar al detalle de un proyecto para revisar evidencias, videos, gráficos y código.
6. Cerrar sesión cuando termines.

## Decisiones técnicas

- React Router se usa para navegar entre login, registro, portafolio y detalle de proyecto.
- `localStorage` guarda usuarios y sesión activa.
- Los charts están hechos con SVG para no depender de librerías externas.
- Las imágenes de ejemplo también se generan en SVG embebido para que el proyecto funcione sin assets adicionales.

## Personalización

Si quieres adaptar la app a tu portafolio real, lo normal es cambiar:

- los datos de `src/data/projects.js`,
- los textos de presentación,
- los enlaces de repositorios y videos,
- los colores y estilo visual en `src/styles.css`.

## Imágenes reales de proyectos

La galería ya está preparada para usar imágenes reales si las colocas en `public` con estos nombres:

- `public/playlist.png` para el proyecto Playlist Interactiva.
- `public/sprite.png` para el proyecto Sprite Runner.

Si agregas esos archivos, la portada y el detalle del proyecto los mostrarán automáticamente. Si todavía no existen, la app usa una imagen de respaldo generada para no romper la interfaz.
