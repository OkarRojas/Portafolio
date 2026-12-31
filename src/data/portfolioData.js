export const profile = {
  shortName: 'Oscar Rojas',
  fullName: 'Oscar Fabian Rojas Baquero',
  monogram: 'OR',
  role: 'Desarrollador Full-Stack',
  academicRole: 'Estudiante de Ciencias de la Computación y Matemáticas (UNAL)',
  valueProposition:
    'Desarrollo aplicaciones web completas, APIs escalables y sistemas de automatización listos para producción.',
  location: 'Colombia',
  availability: 'Disponible para proyectos',
  cvPath: '[EDITAR: ruta_cv.pdf]',
  email: '[EDITAR: email]',
  aboutSummary:
    'Combino fundamentos matemáticos y rigor en ciencias de la computación para diseñar software claro, eficiente y mantenible. Me enfoco en entender el problema real antes de escribir código y en entregar soluciones funcionales de extremo a extremo.',
  education: {
    degree: 'Ciencias de la Computación y Matemáticas',
    institution: 'Universidad Nacional de Colombia',
    shortInstitution: 'UNAL',
  },
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'Intermedio / Avanzado' },
    { name: 'Portugués', level: 'Básico / Intermedio' },
  ],
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '[EDITAR: URL]',
      url: '[EDITAR: URL]',
      description: 'Código fuente y proyectos técnicos',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: '[EDITAR: URL]',
      url: '[EDITAR: URL]',
      description: 'Perfil profesional y red de contactos',
    },
    {
      id: 'workana',
      label: 'Workana',
      handle: '[EDITAR: URL]',
      url: '[EDITAR: URL]',
      description: 'Contratación para proyectos freelance',
    },
  ],
};

export const projects = [
  {
    id: 'rozvi-ecommerce',
    index: '01',
    title: 'ROZVI E-Commerce',
    subtitle: 'Plataforma web full-stack para comercio real',
    category: 'Full-Stack · E-Commerce',
    accent: 'commerce',
    gridSpan: 'wide',
    summary:
      'Plataforma web full-stack para comercio real con control de inventario en tiempo real y pagos integrados con Mercado Pago.',
    problem:
      'Gestionar ventas reales, stock actualizado y confirmaciones de pago sin sobreventas ni procesos manuales requería una arquitectura transaccional confiable y fácil de operar.',
    solution:
      'Se construyó una tienda completa con panel de gestión, sincronización de inventario en tiempo real, flujo de checkout integrado con Mercado Pago y despliegue containerizado con Docker Compose.',
    highlights: [
      'Control de inventario en tiempo real con validaciones en backend y persistencia en PostgreSQL.',
      'Integración completa con Mercado Pago para procesamiento y verificación de pagos.',
      'Arquitectura modular containerizada lista para levantar y escalar con Docker Compose.',
    ],
    stack: ['React', 'FastAPI', 'PostgreSQL', 'Docker Compose'],
    githubUrl: '[EDITAR: URL_GITHUB_ROZVI]',
    demoUrl: '[EDITAR: URL_DEMO_ROZVI]',
    featuredTag: 'Proyecto insignia',
  },
  {
    id: 'whtbot',
    index: '02',
    title: 'WhtBot',
    subtitle: 'Automatización de atención y pedidos en WhatsApp',
    category: 'Automatización · API',
    accent: 'messaging',
    gridSpan: 'medium',
    summary:
      'Bot automatizado de atención y pedidos conectado a la API oficial de WhatsApp Cloud (Meta).',
    problem:
      'Atender consultas repetitivas y registrar pedidos manualmente en WhatsApp genera demoras, errores de transcripción y pérdida de oportunidades de venta.',
    solution:
      'API conectada mediante webhooks a WhatsApp Cloud API que procesa mensajes entrantes, guía al usuario en su pedido y almacena cada interacción y orden en PostgreSQL.',
    highlights: [
      'Integración directa con la API oficial de WhatsApp Cloud (Meta) mediante webhooks.',
      'Flujo conversacional estructurado para atención automatizada y toma de pedidos.',
      'Registro persistente de clientes, sesiones y órdenes en base de datos relacional.',
    ],
    stack: ['FastAPI', 'PostgreSQL', 'Meta Cloud API'],
    githubUrl: '[EDITAR: URL_GITHUB_WHTBOT]',
    demoUrl: '[EDITAR: URL_DEMO_WHTBOT]',
    featuredTag: 'Meta Cloud API',
  },
  {
    id: 'oracle-vector-search',
    index: '03',
    title: 'Búsqueda Vectorial en Oracle 26ai',
    subtitle: 'Optimización semántica y procesamiento por lotes',
    category: 'Bases de Datos · Rendimiento',
    accent: 'database',
    gridSpan: 'third',
    summary:
      'Optimización de consultas y búsqueda semántica mediante índice HNSW (similitud coseno) y procesamiento masivo por lotes (BULK COLLECT / LIMIT).',
    problem:
      'Las búsquedas textuales tradicionales no capturan similitud semántica y las operaciones fila a fila degradan severamente el rendimiento ante grandes volúmenes de datos.',
    solution:
      'Implementación de búsqueda vectorial con índice HNSW bajo métrica de similitud coseno y rutinas PL/SQL optimizadas con procesamiento masivo por lotes.',
    highlights: [
      'Índice vectorial HNSW configurado con métrica de similitud coseno en Oracle Database 26ai.',
      'Procesamiento masivo eficiente utilizando BULK COLLECT y LIMIT en PL/SQL.',
      'Reducción significativa de cambios de contexto entre SQL y PL/SQL.',
    ],
    stack: ['Oracle Database 26ai', 'PL/SQL'],
    githubUrl: '[EDITAR: URL_GITHUB_ORACLE]',
    demoUrl: '',
    featuredTag: 'HNSW · PL/SQL',
  },
  {
    id: 'jarvis',
    index: '04',
    title: 'JARVIS',
    subtitle: 'Asistente digital controlado por voz',
    category: 'IA · Automatización Local',
    accent: 'ai',
    gridSpan: 'third',
    summary:
      'Asistente digital con reconocimiento de voz y ejecución de comandos del sistema local.',
    problem:
      'Ejecutar tareas frecuentes en el entorno local mediante teclado y múltiples ventanas interrumpe el flujo de trabajo y resta agilidad.',
    solution:
      'Asistente en Python capaz de escuchar órdenes por voz, interpretar la intención combinando modelos en la nube (Gemini API) y locales (Ollama), y ejecutar comandos del sistema.',
    highlights: [
      'Pipeline de reconocimiento de voz conectado a interpretación de intención con IA.',
      'Soporte híbrido entre Gemini API y ejecución local con Ollama.',
      'Automatización directa de comandos y utilidades del sistema operativo.',
    ],
    stack: ['Python', 'Gemini API', 'Ollama'],
    githubUrl: '[EDITAR: URL_GITHUB_JARVIS]',
    demoUrl: '',
    featuredTag: 'Voz + LLM',
  },
  {
    id: 'my-game-hub',
    index: '05',
    title: 'My-Game-Hub',
    subtitle: 'Repositorio interactivo de videojuegos',
    category: 'Web App · Full-Stack',
    accent: 'gaming',
    gridSpan: 'third',
    summary:
      'Repositorio web interactivo para gestionar y explorar videojuegos.',
    problem:
      'Mantener organizada una colección personal de videojuegos con búsquedas ágiles y una interfaz atractiva suele dispersarse en listas estáticas.',
    solution:
      'Aplicación web full-stack con frontend reactivo en React y backend REST en FastAPI para explorar, organizar y administrar el catálogo de forma centralizada.',
    highlights: [
      'Interfaz interactiva y rápida orientada a la exploración del catálogo.',
      'API REST limpia y desacoplada construida con FastAPI.',
      'Flujo sencillo para gestionar y consultar entradas de videojuegos.',
    ],
    stack: ['React', 'FastAPI'],
    githubUrl: '[EDITAR: URL_GITHUB_GAMEHUB]',
    demoUrl: '[EDITAR: URL_DEMO_GAMEHUB]',
    featuredTag: 'Catálogo web',
  },
];

export const techStack = [
  {
    id: 'backend',
    category: 'Backend',
    items: ['Python', 'FastAPI', 'Node.js'],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    items: ['React', 'Vite', 'HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'databases',
    category: 'Bases de Datos',
    items: ['PostgreSQL', 'Oracle Database (PL/SQL)', 'SQL'],
  },
  {
    id: 'tools',
    category: 'Herramientas',
    items: ['Docker', 'Git', 'GitHub'],
  },
];
