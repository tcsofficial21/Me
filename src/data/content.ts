export type Language = 'es' | 'en';

/** Plain string when the text is the same in every language. */
export type LocalizedText = string | Record<Language, string>;

export function localize(text: LocalizedText, lang: Language): string {
  return typeof text === 'string' ? text : text[lang];
}

export interface ArchNode {
  id: string;
  name: string;
  path: string;
  kind: 'file' | 'folder';
  depth: number;
  tag: string;
  summary: Record<Language, string>;
  items?: string[];
}

export interface SlimFileFeature {
  id: string;
  code: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
}

export interface StackRow {
  layer: Record<Language, string>;
  tech: LocalizedText;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: Record<Language, string>;
  tags: LocalizedText[];
}

export interface Screenshot {
  src: string;
  width: number;
  height: number;
  label: Record<Language, string>;
}

export interface Project {
  id: string;
  icon: 'tasks' | 'game';
  name: LocalizedText;
  meta: Record<Language, string>;
  summary: Record<Language, string>;
  tags: LocalizedText[];
  screenshots: Screenshot[];
}

export interface TimelineCommit {
  id: string;
  branch?: string;
  date: Record<Language, string>;
  title: Record<Language, string>;
  org: Record<Language, string>;
  summary: Record<Language, string>;
}

export const PROFILE = {
  name: 'Paul Cespedes',
  handle: 'tcsofficial21',
  avatarUrl: './profile.webp',
  slimfileIconUrl: './slimfile-icon.jpeg',
  email: 'paul.cespedes@icloud.com',
  githubUrl: 'https://github.com/tcsofficial21',
  linkedinUrl: 'https://www.linkedin.com/in/paul-cespedes-563152333',
  xUrl: 'https://x.com/PaulDiego3535',
  xHandle: '@PaulDiego3535',
  slimfilePrivacyUrl: 'https://tcsofficial21.github.io/',
  slimfileRepoUrl: 'https://github.com/tcsofficial21/tcsofficial21.github.io',
  location: {
    es: 'Lima, Perú',
    en: 'Lima, Peru',
  },
} as const;

export const UI_COPY: Record<
  Language,
  {
    nav: {
      projects: string;
      stack: string;
      journey: string;
      contact: string;
    };
    hero: {
      pill: string;
      roles: string[];
      lead: string;
      ctaProject: string;
      ctaCopyEmail: string;
      ctaCopied: string;
    };
    manifesto: string;
    terminal: {
      title: string;
      placeholder: string;
      unknownCommand: string;
      cleared: string;
      copiedEmail: string;
    };
    projects: {
      sectionPath: string;
      sectionTitle: string;
      statusBeta: string;
      localBadge: string;
      tabs: {
        overview: string;
        architecture: string;
        stack: string;
      };
      slimfileTagline: string;
      stats: { label: string; value: string }[];
      archSelectedLabel: string;
      qaLabel: string;
      copyCmd: string;
      copiedCmd: string;
      privacyLinkLabel: string;
      publicRepoLabel: string;
      publicRepoDesc: string;
    };
    moreProjects: {
      sectionPath: string;
      sectionTitle: string;
    };
    stack: {
      sectionPath: string;
      sectionTitle: string;
    };
    journey: {
      sectionPath: string;
      sectionTitle: string;
    };
    contact: {
      sectionPath: string;
      sectionTitle: string;
      sendEmail: string;
      copyEmail: string;
      copied: string;
      availability: string;
    };
    footer: {
      rights: string;
      stack: string;
    };
  }
> = {
  es: {
    nav: {
      projects: 'slimfile',
      stack: 'stack',
      journey: 'log',
      contact: 'contacto',
    },
    hero: {
      pill: 'Lima, PE · UCSUR, 5.º ciclo en 2027',
      roles: [
        'Mobile Dev · React Native & TypeScript',
        'Creador de SlimFile · Privacidad en dispositivo',
        'Ing. de Software · C++ · Python · IA',
      ],
      lead: 'Desarrollo apps móviles rápidas y privadas en dispositivo, combinando ingeniería de software, IA y Google Workspace.',
      ctaProject: 'Ver SlimFile',
      ctaCopyEmail: 'Copiar correo',
      ctaCopied: '¡Copiado!',
    },
    manifesto: 'Código tipado, fotos que nunca salen de tu dispositivo y software real en manos de usuarios.',
    terminal: {
      title: 'PaulCespedes:~/me',
      placeholder: 'help, slimfile, skills, contact...',
      unknownCommand: 'comando no encontrado (usa "help")',
      cleared: 'limpio.',
      copiedEmail: 'copiado: paul.cespedes@icloud.com',
    },
    projects: {
      sectionPath: '~/projects',
      sectionTitle: 'SlimFile',
      statusBeta: 'Play Closed Beta',
      localBadge: 'Local-First',
      tabs: {
        overview: '01 // Core',
        architecture: '02 // Arquitectura',
        stack: '03 // Stack & Seguridad',
      },
      slimfileTagline: 'Compresor exacto de fotos y creador de PDF A4 ligero en dispositivo.',
      stats: [
        { label: 'Proceso', value: 'En dispositivo' },
        { label: 'WebP', value: '-30% peso' },
        { label: 'Lote máx.', value: '10 · 30 con anuncio' },
        { label: 'Runtime', value: 'RN 0.88 · SDK 58' },
      ],
      archSelectedLabel: 'MÓDULO',
      qaLabel: 'QA & EAS Build',
      copyCmd: 'Copiar',
      copiedCmd: 'Copiado',
      privacyLinkLabel: 'Privacidad',
      publicRepoLabel: 'tcsofficial21.github.io',
      publicRepoDesc: 'Política de Privacidad y app-ads.txt de SlimFile · Repo público',
    },
    moreProjects: {
      sectionPath: '~/projects --more',
      sectionTitle: 'Más proyectos',
    },
    stack: {
      sectionPath: '~/stack',
      sectionTitle: 'Stack Técnico',
    },
    journey: {
      sectionPath: '~/journey',
      sectionTitle: 'Trayectoria',
    },
    contact: {
      sectionPath: '~/contact',
      sectionTitle: 'Contacto',
      sendEmail: 'Escribir',
      copyEmail: 'Copiar',
      copied: 'Copiado',
      availability: 'Lima, Perú (UTC-5) · Disponible para proyectos y prácticas',
    },
    footer: {
      rights: '© 2026 Paul Cespedes',
      stack: 'React · TypeScript · CSS Scroll-Driven',
    },
  },
  en: {
    nav: {
      projects: 'slimfile',
      stack: 'stack',
      journey: 'log',
      contact: 'contact',
    },
    hero: {
      pill: 'Lima, PE · UCSUR, 5th term in 2027',
      roles: [
        'Mobile Dev · React Native & TypeScript',
        'Creator of SlimFile · On-device privacy',
        'Software Eng. · C++ · Python · AI',
      ],
      lead: 'I build fast, privacy-first mobile apps that run on-device, combining software engineering, AI workflows, and Google Workspace.',
      ctaProject: 'Explore SlimFile',
      ctaCopyEmail: 'Copy email',
      ctaCopied: 'Copied!',
    },
    manifesto: 'Typed code, photos that never leave your device, and real software shipped to users.',
    terminal: {
      title: 'PaulCespedes:~/me',
      placeholder: 'help, slimfile, skills, contact...',
      unknownCommand: 'command not found (try "help")',
      cleared: 'cleared.',
      copiedEmail: 'copied: paul.cespedes@icloud.com',
    },
    projects: {
      sectionPath: '~/projects',
      sectionTitle: 'SlimFile',
      statusBeta: 'Play Closed Beta',
      localBadge: 'Local-First',
      tabs: {
        overview: '01 // Core',
        architecture: '02 // Architecture',
        stack: '03 // Stack & Security',
      },
      slimfileTagline: 'Exact target-size photo compressor & lightweight on-device A4 PDF creator.',
      stats: [
        { label: 'Processing', value: 'On-device' },
        { label: 'WebP', value: '-30% size' },
        { label: 'Max batch', value: '10 · 30 with an ad' },
        { label: 'Runtime', value: 'RN 0.88 · SDK 58' },
      ],
      archSelectedLabel: 'MODULE',
      qaLabel: 'QA & EAS Build',
      copyCmd: 'Copy',
      copiedCmd: 'Copied',
      privacyLinkLabel: 'Privacy',
      publicRepoLabel: 'tcsofficial21.github.io',
      publicRepoDesc: 'SlimFile Privacy Policy & app-ads.txt · Public repo',
    },
    moreProjects: {
      sectionPath: '~/projects --more',
      sectionTitle: 'More projects',
    },
    stack: {
      sectionPath: '~/stack',
      sectionTitle: 'Tech Stack',
    },
    journey: {
      sectionPath: '~/journey',
      sectionTitle: 'Journey',
    },
    contact: {
      sectionPath: '~/contact',
      sectionTitle: 'Contact',
      sendEmail: 'Email me',
      copyEmail: 'Copy',
      copied: 'Copied',
      availability: 'Lima, Peru (UTC-5) · Open to collaborations & internships',
    },
    footer: {
      rights: '© 2026 Paul Cespedes',
      stack: 'React · TypeScript · CSS Scroll-Driven',
    },
  },
};

export const SLIMFILE_SCREENSHOTS: Screenshot[] = [
  {
    src: './slimfile/compress.webp',
    width: 540,
    height: 1180,
    label: { es: 'Comprimir fotos', en: 'Compress photos' },
  },
  {
    src: './slimfile/pdf.webp',
    width: 540,
    height: 1180,
    label: { es: 'Crear PDF', en: 'Create PDF' },
  },
  {
    src: './slimfile/history.webp',
    width: 540,
    height: 1180,
    label: { es: 'Historial', en: 'History' },
  },
];

export const SLIMFILE_FEATURES: SlimFileFeature[] = [
  {
    id: 'compression',
    code: '01',
    title: {
      es: 'Compresión exacta',
      en: 'Exact compression',
    },
    summary: {
      es: 'Peso objetivo dinámico (25 KB – 2 MB o custom), JPEG y WebP (-30%) en lotes de 10 fotos, o hasta 30 viendo un anuncio.',
      en: 'Dynamic size targets (25 KB – 2 MB or custom), JPEG & WebP (-30%) in batches of 10 photos, or up to 30 by watching an ad.',
    },
  },
  {
    id: 'comparator',
    code: '02',
    title: {
      es: 'Comparador Antes / Después',
      en: 'Before / After slider',
    },
    summary: {
      es: 'Slider táctil con zoom doble toque y pulsación larga para inspeccionar el original.',
      en: 'Touch split slider with double-tap zoom and press-and-hold original preview.',
    },
  },
  {
    id: 'pdf',
    code: '03',
    title: {
      es: 'Escáner & PDF A4',
      en: 'A4 PDF scanner',
    },
    summary: {
      es: 'Fotos o cámara a un PDF A4 ligero con filtro B&W Escáner, rotación y drag-to-reorder.',
      en: 'Photos or camera to a lightweight A4 PDF with B&W Scanner filter, rotate & drag-to-reorder.',
    },
  },
  {
    id: 'glass',
    code: '04',
    title: {
      es: 'Liquid Glass & Accesibilidad',
      en: 'Liquid Glass & Accessibility',
    },
    summary: {
      es: 'Barra flotante con expo-blur nativo, 6 acentos, historial local, Reduce Motion y hápticos.',
      en: 'Native expo-blur floating bar, 6 accents, local history, Reduce Motion & haptics.',
    },
  },
];

export const SLIMFILE_ARCH: ArchNode[] = [
  {
    id: 'app-tsx',
    name: 'App.tsx',
    path: 'App.tsx',
    kind: 'file',
    depth: 0,
    tag: 'entry',
    summary: {
      es: 'Proveedores de contexto, layout responsive y navegación Liquid Glass.',
      en: 'Context providers, responsive layout, and Liquid Glass tab navigation.',
    },
  },
  {
    id: 'app-json',
    name: 'app.json / eas.json',
    path: 'app.json + eas.json',
    kind: 'file',
    depth: 0,
    tag: 'CNG',
    summary: {
      es: 'Configuración nativa CNG, Photo Picker (sin READ_MEDIA_*) y perfiles EAS Build.',
      en: 'CNG native config, Photo Picker (blocks READ_MEDIA_*), and EAS Build profiles.',
    },
  },
  {
    id: 'threat-model',
    name: 'THREAT-MODEL.md',
    path: 'THREAT-MODEL.md',
    kind: 'file',
    depth: 0,
    tag: 'sec',
    summary: {
      es: 'Procesamiento en dispositivo, limpieza EXIF/GPS por defecto y permisos mínimos.',
      en: 'On-device processing, default EXIF/GPS stripping, and least-privilege permissions.',
    },
  },
  {
    id: 'src-screens',
    name: 'src/screens/',
    path: 'src/screens/',
    kind: 'folder',
    depth: 1,
    tag: 'views',
    summary: {
      es: 'Flujos principales de la aplicación.',
      en: 'Primary application screens.',
    },
    items: ['CompressScreen', 'PdfScreen', 'HistoryScreen', 'SettingsScreen'],
  },
  {
    id: 'src-components',
    name: 'src/components/',
    path: 'src/components/',
    kind: 'folder',
    depth: 1,
    tag: 'UI',
    summary: {
      es: 'Superficies Liquid Glass, comparador táctil y carruseles.',
      en: 'Liquid Glass surfaces, touch comparator, and thumbnail carousels.',
    },
    items: ['FloatingTabBar', 'GlassSurface', 'ImageComparisonModal', 'HistoryView'],
  },
  {
    id: 'src-services',
    name: 'src/services/',
    path: 'src/services/',
    kind: 'folder',
    depth: 1,
    tag: 'engine',
    summary: {
      es: 'Motores locales de compresión, PDF, galería, almacenamiento y AdMob UMP.',
      en: 'On-device compression, PDF, gallery, storage, and AdMob UMP services.',
    },
    items: ['compressorEngine', 'pdfEngine', 'galleryService', 'storageService', 'adService'],
  },
  {
    id: 'src-hooks',
    name: 'src/hooks/ & utils/',
    path: 'src/hooks/ + utils/',
    kind: 'folder',
    depth: 1,
    tag: 'core',
    summary: {
      es: 'Hooks desacoplados, opciones de peso objetivo testeadas con Jest y tokens Apple HIG.',
      en: 'Decoupled hooks, Jest-tested target sizing utilities, and Apple HIG tokens.',
    },
    items: ['useImageCompressor', 'usePdfGenerator', 'useReduceMotion', 'targetOptions.test'],
  },
];

export const SLIMFILE_STACK_ROWS: StackRow[] = [
  {
    layer: { es: 'Framework', en: 'Framework' },
    tech: 'Expo SDK 58 · React Native 0.88 · React 19.3 · TypeScript Strict',
  },
  {
    layer: { es: 'UI & Media', en: 'UI & Media' },
    tech: 'expo-blur · expo-image-manipulator · expo-print · AsyncStorage · expo-updates',
  },
  {
    layer: { es: 'Privacidad', en: 'Privacy' },
    tech: {
      es: 'Fotos en dispositivo · Sin EXIF/GPS · Photo Picker · Google UMP · THREAT-MODEL.md',
      en: 'Photos stay on-device · No EXIF/GPS · Photo Picker · Google UMP · THREAT-MODEL.md',
    },
  },
  {
    layer: { es: 'QA & Build', en: 'QA & Build' },
    tech: 'Jest (jest-expo) · ESLint · tsc --noEmit · EAS Build (CNG)',
  },
];

export const SLIMFILE_COMMANDS = [
  'npx tsc --noEmit && npx jest --no-cache src/',
  'npx eas-cli@latest build --platform android --profile production',
];

export const MORE_PROJECTS: Project[] = [
  {
    id: 'noteplus',
    icon: 'tasks',
    name: 'NotePlus',
    meta: { es: 'iOS y Android · desde ago. 2026', en: 'iOS & Android · since Aug 2026' },
    summary: {
      es: 'App de tareas con calendario mensual, semanal y de 24 h, recordatorios locales, tareas recurrentes y respaldo en JSON. En desarrollo.',
      en: 'Task app with month, week, and 24-hour calendar views, local reminders, recurring tasks, and JSON backups. In development.',
    },
    tags: ['React Native', 'Expo SDK 58', 'TypeScript', 'Jest', 'GitHub Actions'],
    screenshots: [
      {
        src: './noteplus/today.webp',
        width: 540,
        height: 1087,
        label: { es: 'Hoy', en: 'Today' },
      },
      {
        src: './noteplus/calendar.webp',
        width: 540,
        height: 1087,
        label: { es: 'Calendario', en: 'Calendar' },
      },
      {
        src: './noteplus/new-list.webp',
        width: 540,
        height: 1087,
        label: { es: 'Nueva lista', en: 'New list' },
      },
    ],
  },
  {
    id: 'island-survival',
    icon: 'game',
    name: { es: 'Supervivencia en las Islas', en: 'Island Survival' },
    meta: { es: 'Juego para Android · desde dic. 2026', en: 'Android game · since Dec 2026' },
    summary: {
      es: 'Supervivencia sin conexión: recolección, combate, refugios, tormentas y una balsa para escapar. Primera isla en desarrollo.',
      en: 'Offline survival: gathering, combat, shelters, storms, and a raft to escape on. First island in development.',
    },
    tags: [
      'Godot 4.8',
      'GDScript',
      'Android',
      { es: 'Desarrollo con IA', en: 'AI-Assisted Development' },
    ],
    screenshots: [
      {
        src: './island-survival/forest.webp',
        width: 900,
        height: 483,
        label: { es: 'Bosque', en: 'Forest' },
      },
      {
        src: './island-survival/raft.webp',
        width: 900,
        height: 483,
        label: { es: 'Construcción de la balsa', en: 'Building the raft' },
      },
      {
        src: './island-survival/rocks.webp',
        width: 900,
        height: 483,
        label: { es: 'Zona rocosa', en: 'Rocky area' },
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'mobile',
    index: '01',
    title: { es: 'Mobile & Frontend', en: 'Mobile & Frontend' },
    tags: ['React Native', 'Expo SDK 58', 'React 19', 'EAS Build', 'Liquid Glass', 'Vite'],
  },
  {
    id: 'languages',
    index: '02',
    title: { es: 'Lenguajes', en: 'Programming' },
    tags: ['TypeScript', 'Python', 'C++', 'JavaScript'],
  },
  {
    id: 'ai-workspace',
    index: '03',
    title: { es: 'IA & Google Workspace', en: 'AI & Google Workspace' },
    tags: [
      { es: 'Desarrollo con IA', en: 'AI-Assisted Development' },
      { es: 'Flujos Agénticos', en: 'Agentic Workflows' },
      'Google Workspace',
    ],
  },
  {
    id: 'quality',
    index: '04',
    title: { es: 'Arquitectura & QA', en: 'Architecture & QA' },
    tags: ['Local-First', 'Jest', 'ESLint', 'Threat Modeling', 'Google Play / UMP', 'Git'],
  },
  {
    id: 'spoken-languages',
    index: '05',
    title: { es: 'Idiomas', en: 'Spoken languages' },
    tags: [
      { es: 'Español', en: 'Spanish' },
      { es: 'Inglés · A1', en: 'English · A1' },
    ],
  },
];

export const TIMELINE_COMMITS: TimelineCommit[] = [
  {
    id: 'slimfile',
    branch: 'HEAD',
    date: { es: 'Oct. 2026 – hoy', en: 'Oct 2026 – present' },
    title: { es: 'SlimFile · MainSwift', en: 'SlimFile · MainSwift' },
    org: { es: 'Android · Play Closed Beta', en: 'Android · Play Closed Beta' },
    summary: {
      es: 'App local-first en React Native 0.88 y Expo SDK 58 con Liquid Glass UI y pruebas Jest.',
      en: 'Local-first app in React Native 0.88 & Expo SDK 58 with Liquid Glass UI and Jest tests.',
    },
  },
  {
    id: 'ucsur',
    branch: 'ucsur',
    date: { es: '2025-1 – hoy', en: '2025 – present' },
    title: { es: 'Ingeniería de Software', en: 'Software Engineering' },
    org: { es: 'UCSUR · Lima, Perú', en: 'UCSUR · Lima, Peru' },
    summary: {
      es: '4 ciclos completados. Algoritmos, estructuras de datos (C++, Python) y diseño de arquitectura de software.',
      en: '4 terms completed. Algorithms, data structures (C++, Python), and software systems architecture.',
    },
  },
  {
    id: 'ai-workspace',
    date: { es: 'Continuo', en: 'Ongoing' },
    title: { es: 'IA & Google Workspace', en: 'AI & Google Workspace' },
    org: { es: 'Productividad Técnica', en: 'Engineering Workflows' },
    summary: {
      es: 'Flujos de desarrollo asistidos por IA y amplio dominio técnico de Google Workspace.',
      en: 'AI-assisted development workflows and broad technical expertise in Google Workspace.',
    },
  },
];
