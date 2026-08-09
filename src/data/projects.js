const toDataUri = (svg) => `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;

const buildVisual = (title, accent, subtitle) =>
  toDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f172a" />
          <stop offset="55%" stop-color="#0f766e" />
          <stop offset="100%" stop-color="#f97316" />
        </linearGradient>
        <radialGradient id="glow" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.9" />
          <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#bg)" />
      <circle cx="240" cy="180" r="260" fill="url(#glow)" />
      <circle cx="980" cy="560" r="220" fill="rgba(255,255,255,0.08)" />
      <rect x="92" y="90" width="1096" height="540" rx="34" fill="rgba(15, 23, 42, 0.72)" stroke="rgba(255,255,255,0.12)" />
      <text x="132" y="205" fill="#f8fafc" font-family="Arial, Helvetica, sans-serif" font-size="54" font-weight="700">${title}</text>
      <text x="132" y="270" fill="#cbd5e1" font-family="Arial, Helvetica, sans-serif" font-size="28">${subtitle}</text>
      <rect x="132" y="324" width="330" height="18" rx="9" fill="#f59e0b" />
      <rect x="132" y="364" width="480" height="18" rx="9" fill="#14b8a6" />
      <rect x="132" y="404" width="400" height="18" rx="9" fill="#fb7185" />
      <rect x="720" y="174" width="372" height="290" rx="24" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" />
      <circle cx="812" cy="266" r="54" fill="#f59e0b" />
      <rect x="900" y="232" width="132" height="24" rx="12" fill="#e2e8f0" />
      <rect x="900" y="272" width="108" height="24" rx="12" fill="#94a3b8" />
      <rect x="812" y="360" width="220" height="18" rx="9" fill="#e2e8f0" />
      <rect x="812" y="394" width="160" height="18" rx="9" fill="#cbd5e1" />
    </svg>
  `);

export const projects = [
  {
    id: 'web1-playlist-project',
    title: 'Playlist Interactiva',
    category: 'Aplicación web musical',
    year: '2026',
    summary:
      'Página web donde el usuario puede crear una playlist y agregar canciones descargadas, con una interfaz simple y funcional para organizar su música.',
    impact:
      'Este proyecto demuestra mi capacidad para construir experiencias interactivas con una lógica clara y una interfaz pensada para la comodidad del usuario.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Frontend'],
    metrics: {
      completion: 95,
      satisfaction: 92,
      delivery: 90,
    },
    images: [
      {
        title: 'Vista general del proyecto',
        src: '/playlist.png',
        fallback: buildVisual('Playlist Interactiva', '#f59e0b', 'Aplicación web con enfoque en playlist e interacción visual.'),
      },
      {
        title: 'Diseño y estructura',
        src: buildVisual('Diseño Frontend', '#14b8a6', 'Estructura visual y organización de contenido.'),
      },
    ],
    videos: [],
    links: [
      { label: 'Repositorio', url: 'https://github.com/AngeloCastellanii/WEB1_Playlist_Project' },
    ],
    codeSnippets: [
      {
        title: 'Enfoque del proyecto',
        code: `const objetivo = 'Crear una experiencia web clara y funcional para clientes.';`,
      },
    ],
    timeline: [
      'Definición del objetivo del proyecto.',
      'Diseño de la interfaz y estructura de contenido.',
      'Presentación final y mejora visual.',
    ],
  },
  {
    id: 'sprite',
    title: 'Sprite Runner',
    category: 'Juego web',
    year: '2025',
    summary:
      'Juego al estilo del dinosaurio de Google, pero con temática de Mario Bros, enfocado en la experiencia de juego y la interacción del usuario.',
    impact:
      'Este proyecto representa mi interés por combinar lógica de programación con diseño de juego y una experiencia divertida y visualmente atractiva.',
    stack: ['JavaScript', 'HTML', 'CSS', 'UI'],
    metrics: {
      completion: 88,
      satisfaction: 90,
      delivery: 86,
    },
    images: [
      {
        title: 'Vista del proyecto',
        src: '/sprite.png',
        fallback: buildVisual('Sprite Runner', '#14b8a6', 'Proyecto de práctica y desarrollo visual.'),
      },
      {
        title: 'Progreso del desarrollo',
        src: buildVisual('Desarrollo', '#fb7185', 'Estructura y evolución del proyecto.'),
      },
    ],
    videos: [],
    links: [
      { label: 'Repositorio', url: 'https://github.com/AngeloMaiale/sprite' },
    ],
    codeSnippets: [
      {
        title: 'Idea central',
        code: `const enfoque = 'Práctica de interfaz y lógica de desarrollo';`,
      },
    ],
    timeline: [
      'Planteamiento inicial del proyecto.',
      'Desarrollo de la interfaz y funcionalidades.',
      'Refinamiento y presentación del resultado.',
    ],
  },
  {
    id: 'proyecto2-frameworks',
    title: 'Visualizador del Tiempo',
    category: 'Visualización interactiva',
    year: '2024',
    summary:
      'Página donde el usuario puede ver el paso del tiempo a través de 10 formas distintas de visualización, combinando creatividad y desarrollo web.',
    impact:
      'Este proyecto muestra mi capacidad para trabajar con ideas creativas, interfaces dinámicas y conceptos visuales más complejos.',
    stack: ['Frameworks', 'JavaScript', 'Frontend', 'UI'],
    metrics: {
      completion: 90,
      satisfaction: 91,
      delivery: 89,
    },
    images: [
      {
        title: 'Proyecto con frameworks',
        src: '/proyecto-tiempo.png',
        fallback: buildVisual('Visualizador del Tiempo', '#f59e0b', 'Trabajo con estructura moderna y componentes.'),
      },
      {
        title: 'Estructura del proyecto',
        src: buildVisual('Arquitectura', '#0ea5e9', 'Diseño y organización del desarrollo.'),
      },
    ],
    videos: [],
    links: [
      { label: 'Repositorio', url: 'https://github.com/TaisirIK/Proyecto2Frameworks' },
    ],
    codeSnippets: [
      {
        title: 'Enfoque técnico',
        code: `const stack = ['Frameworks', 'Frontend', 'JavaScript'];`,
      },
    ],
    timeline: [
      'Definición de la propuesta del proyecto.',
      'Implementación con enfoque en frameworks.',
      'Resultado final y organización del contenido.',
    ],
  },
];
