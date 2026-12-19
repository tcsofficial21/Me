export type Language = 'es' | 'en';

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
  metrics: Record<Language, string[]>;
}

export interface StackRow {
  layer: Record<Language, string>;
  tech: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  command: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  tags: string[];
}

export interface TimelineCommit {
  hash: string;
  branch?: string;
  date: Record<Language, string>;
  title: Record<Language, string>;
  org: Record<Language, string>;
  summary: Record<Language, string>;
  highlights: Record<Language, string[]>;
}

export const PROFILE = {
  name: 'Paul Cespedes',
  handle: 'tcsofficial21',
  avatarUrl: './profile.jpg',
  avatarFallbackUrl: 'https://avatars.githubusercontent.com/u/143049309?v=4',
  email: 'paul.cespedes@icloud.com',
  supportEmail: 'mainswift.soporte@gmail.com',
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
  university: 'UCSUR',
} as const;

export const UI_COPY: Record<
  Language,
  {
    nav: {
      about: string;
      projects: string;
      stack: string;
      journey: string;
      contact: string;
    };
    statusBadge: string;
    hero: {
      eyebrow: string;
      role: string;
      lead: string;
      metaLocation: string;
      metaEducation: string;
      metaFocus: string;
      ctaProject: string;
      ctaCopyEmail: string;
      ctaCopied: string;
      ctaTerminalHint: string;
    };
    terminal: {
      title: string;
      bootBanner: string;
      placeholder: string;
      quickLabel: string;
      helpIntro: string;
      unknownCommand: string;
      cleared: string;
      langSwitched: string;
      copiedEmail: string;
    };
    projects: {
      sectionPath: string;
      sectionTitle: string;
      sectionLead: string;
      flagshipBadge: string;
      privateBadge: string;
      statusBeta: string;
      tabs: {
        overview: string;
        architecture: string;
        stack: string;
        security: string;
      };
      slimfileTagline: string;
      slimfileDescription: string;
      stats: { label: string; value: string }[];
      archHint: string;
      archSelectedLabel: string;
      archIncludesLabel: string;
      qaTitle: string;
      easTitle: string;
      copyCmd: string;
      copiedCmd: string;
      securityPillars: { title: string; detail: string }[];
      privacyLinkLabel: string;
      secondaryTitle: string;
      secondaryRepoBadge: string;
      secondaryDesc: string;
      secondaryLive: string;
      secondarySource: string;
      roadmapTitle: string;
      roadmapDesc: string;
    };
    stack: {
      sectionPath: string;
      sectionTitle: string;
      sectionLead: string;
    };
    journey: {
      sectionPath: string;
      sectionTitle: string;
      sectionLead: string;
    };
    contact: {
      sectionPath: string;
      sectionTitle: string;
      sectionLead: string;
      primaryCardLabel: string;
      sendEmail: string;
      copyEmail: string;
      copied: string;
      channelsTitle: string;
      availabilityLine: string;
    };
    footer: {
      builtWith: string;
      rights: string;
    };
  }
> = {
  es: {
    nav: {
      about: '~/inicio',
      projects: '~/proyectos',
      stack: '~/stack',
      journey: '~/trayectoria',
      contact: '~/contacto',
    },
    statusBadge: 'disponible para proyectos y prácticas',
    hero: {
      eyebrow: 'paul@lima:~$ whoami',
      role: 'Estudiante de Ingeniería de Software & Desarrollador Mobile',
      lead: 'Construyo aplicaciones móviles rápidas, privadas y 100% local-first con React Native y TypeScript. Combino fundamentos sólidos de software (C++, Python) con desarrollo potenciado por IA y automatización sobre Google Workspace.',
      metaLocation: 'Lima, Perú',
      metaEducation: '5.º ciclo · Ing. de Software @ UCSUR',
      metaFocus: 'Creador de SlimFile (Play Closed Beta)',
      ctaProject: 'Explorar SlimFile',
      ctaCopyEmail: 'Copiar correo',
      ctaCopied: '¡Correo copiado!',
      ctaTerminalHint: 'O escribe un comando en la terminal →',
    },
    terminal: {
      title: 'paul@dev:~/portfolio — zsh',
      bootBanner: 'Sesión lista. Escribe "help" o haz clic en un comando rápido.',
      placeholder: 'Escribe un comando (ej. help, slimfile, skills, contact)...',
      quickLabel: 'comandos:',
      helpIntro: 'Comandos disponibles:',
      unknownCommand: 'comando no encontrado. Escribe "help" para ver las opciones.',
      cleared: 'Terminal limpiada.',
      langSwitched: 'Idioma cambiado a Español (ES).',
      copiedEmail: 'Correo copiado al portapapeles: paul.cespedes@icloud.com',
    },
    projects: {
      sectionPath: 'ls -la ~/projects',
      sectionTitle: 'Proyectos Destacados',
      sectionLead:
        'Producto propio en prueba cerrada en Google Play y arquitectura diseñada para rendimiento local, privacidad real y cero fricción.',
      flagshipBadge: 'PROYECTO PRINCIPAL · MAINSWIFT',
      privateBadge: 'Repo privado',
      statusBeta: 'Android · Play Closed Beta',
      tabs: {
        overview: '01 // Módulos',
        architecture: '02 // Arquitectura',
        stack: '03 // Stack & QA',
        security: '04 // Privacidad',
      },
      slimfileTagline:
        'Compresor exacto de fotos y creador de PDF A4 ligero · 100% Local-First',
      slimfileDescription:
        'Aplicación móvil nativa construida con Expo SDK 58 y React Native 0.88. Permite alcanzar pesos exactos en KB/MB, comparar nitidez antes/después en tiempo real y generar documentos PDF A4 directamente en el dispositivo, sin subir jamás un archivo a servidores externos.',
      stats: [
        { label: 'Procesamiento', value: '100% Local' },
        { label: 'Ahorro WebP', value: '-30% extra' },
        { label: 'Lotes máx.', value: '30 fotos' },
        { label: 'Runtime', value: 'RN 0.88 · SDK 58' },
      ],
      archHint: 'Haz clic en cualquier archivo o carpeta para inspeccionar su responsabilidad:',
      archSelectedLabel: 'INSPECTOR DE MÓDULO',
      archIncludesLabel: 'Componentes / alcance:',
      qaTitle: 'Verificación, tipado estricto y tests',
      easTitle: 'Compilación nativa con EAS Build (CNG)',
      copyCmd: 'Copiar',
      copiedCmd: 'Copiado',
      securityPillars: [
        {
          title: 'Cero subida a servidores',
          detail:
            'Tanto la compresión de imágenes como la generación de PDF A4 corren exclusivamente en el dispositivo del usuario.',
        },
        {
          title: 'Sanitización EXIF y GPS por defecto',
          detail:
            'Elimina metadatos de ubicación y cámara automáticamente al optimizar imágenes, con control desde Ajustes.',
        },
        {
          title: 'Permisos mínimos (Google Play Photo Picker)',
          detail:
            'Bloquea permisos amplios de lectura multimedia (READ_MEDIA_IMAGES / READ_MEDIA_VIDEO) y usa selección explícita.',
        },
        {
          title: 'Threat Modeling y Consentimiento UMP',
          detail:
            'Controles documentados en THREAT-MODEL.md junto con Google UMP para gestión transparente de privacidad en anuncios opcionales.',
        },
      ],
      privacyLinkLabel: 'Ver Política de Privacidad publicada',
      secondaryTitle: 'tcsofficial21.github.io — Portal Legal & AdMob de SlimFile',
      secondaryRepoBadge: 'Repo público · GitHub Pages',
      secondaryDesc:
        'Sitio estático ultraligero que publica la Política de Privacidad oficial de SlimFile (com.mainswift.slimfile) y el archivo app-ads.txt verificado para Google Play y AdMob, con diseño adaptable claro/oscuro.',
      secondaryLive: 'Visitar sitio',
      secondarySource: 'Ver código en GitHub',
      roadmapTitle: 'Otros repositorios privados y laboratorio UCSUR',
      roadmapDesc:
        'Algoritmos y estructuras de datos en C++ y Python, automatizaciones con Google Workspace y prototipos asistidos con IA actualmente en repositorios privados.',
    },
    stack: {
      sectionPath: 'cat ~/skills.json',
      sectionTitle: 'Stack Técnico & Enfoque',
      sectionLead:
        'Herramientas que uso a diario para pasar de idea a producto funcional con código tipado, limpio y verificable.',
    },
    journey: {
      sectionPath: 'git log --graph --oneline',
      sectionTitle: 'Formación & Trayectoria',
      sectionLead:
        'Combinando ingeniería de software universitaria con desarrollo independiente de productos móviles reales.',
    },
    contact: {
      sectionPath: './connect.sh --paul',
      sectionTitle: 'Hablemos',
      sectionLead:
        '¿Buscas un desarrollador mobile/software con mentalidad de producto, dominio de React Native/TypeScript y flujo de trabajo acelerado con IA? Escríbeme directo.',
      primaryCardLabel: 'CANAL DIRECTO',
      sendEmail: 'Enviar correo',
      copyEmail: 'Copiar correo',
      copied: 'Copiado',
      channelsTitle: 'PERFILES Y ENLACES',
      availabilityLine: 'Lima, Perú (UTC-5) · Remoto o híbrido · Respuesta rápida',
    },
    footer: {
      builtWith: 'Construido con React + Vite + TypeScript · Estilo Terminal',
      rights: '© 2026 Paul Cespedes',
    },
  },
  en: {
    nav: {
      about: '~/home',
      projects: '~/projects',
      stack: '~/stack',
      journey: '~/journey',
      contact: '~/contact',
    },
    statusBadge: 'open to collaborations & internships',
    hero: {
      eyebrow: 'paul@lima:~$ whoami',
      role: 'Software Engineering Student & Mobile Developer',
      lead: 'I build fast, privacy-first, 100% local-first mobile apps with React Native and TypeScript. I combine solid software fundamentals (C++, Python) with AI-assisted engineering and deep Google Workspace expertise.',
      metaLocation: 'Lima, Peru',
      metaEducation: '5th Term · Software Engineering @ UCSUR',
      metaFocus: 'Creator of SlimFile (Play Closed Beta)',
      ctaProject: 'Inspect SlimFile',
      ctaCopyEmail: 'Copy email',
      ctaCopied: 'Email copied!',
      ctaTerminalHint: 'Or type a command in the terminal →',
    },
    terminal: {
      title: 'paul@dev:~/portfolio — zsh',
      bootBanner: 'Session ready. Type "help" or click any quick command below.',
      placeholder: 'Type a command (e.g. help, slimfile, skills, contact)...',
      quickLabel: 'commands:',
      helpIntro: 'Available commands:',
      unknownCommand: 'command not found. Type "help" to list available commands.',
      cleared: 'Terminal cleared.',
      langSwitched: 'Language switched to English (EN).',
      copiedEmail: 'Email copied to clipboard: paul.cespedes@icloud.com',
    },
    projects: {
      sectionPath: 'ls -la ~/projects',
      sectionTitle: 'Featured Work',
      sectionLead:
        'A shipping mobile product in Google Play closed beta, engineered for on-device speed, real privacy, and zero friction.',
      flagshipBadge: 'FLAGSHIP PRODUCT · MAINSWIFT',
      privateBadge: 'Private repo',
      statusBeta: 'Android · Play Closed Beta',
      tabs: {
        overview: '01 // Modules',
        architecture: '02 // Architecture',
        stack: '03 // Stack & QA',
        security: '04 // Privacy',
      },
      slimfileTagline:
        'Exact photo compressor & lightweight A4 PDF creator · 100% Local-First',
      slimfileDescription:
        'Native mobile app built with Expo SDK 58 and React Native 0.88. Hits exact KB/MB file-size targets, provides real-time touch before/after inspection, and builds lightweight A4 PDFs completely on-device—never uploading user files to external servers.',
      stats: [
        { label: 'Processing', value: '100% Local' },
        { label: 'WebP savings', value: '-30% extra' },
        { label: 'Max batch', value: '30 photos' },
        { label: 'Runtime', value: 'RN 0.88 · SDK 58' },
      ],
      archHint: 'Click any file or directory to inspect its responsibility:',
      archSelectedLabel: 'MODULE INSPECTOR',
      archIncludesLabel: 'Key files / scope:',
      qaTitle: 'Strict typing, linting & unit tests',
      easTitle: 'Native builds with EAS Build (CNG)',
      copyCmd: 'Copy',
      copiedCmd: 'Copied',
      securityPillars: [
        {
          title: 'Zero server uploads',
          detail:
            'Both photo compression and A4 PDF generation run exclusively on the user’s local device.',
        },
        {
          title: 'EXIF & GPS stripping by default',
          detail:
            'Automatically removes camera and location metadata during optimization, configurable in Settings.',
        },
        {
          title: 'Least-privilege permissions (Photo Picker)',
          detail:
            'Blocks broad media-read permissions (READ_MEDIA_IMAGES / READ_MEDIA_VIDEO) in favor of explicit Photo Picker access.',
        },
        {
          title: 'Threat Modeling & Google UMP',
          detail:
            'Security controls documented in THREAT-MODEL.md alongside Google UMP consent for optional rewarded ads.',
        },
      ],
      privacyLinkLabel: 'Open live Privacy Policy',
      secondaryTitle: 'tcsofficial21.github.io — SlimFile Privacy & AdMob Portal',
      secondaryRepoBadge: 'Public repo · GitHub Pages',
      secondaryDesc:
        'Lightweight static site hosting SlimFile’s official Privacy Policy (com.mainswift.slimfile) and verified app-ads.txt for Google Play & AdMob compliance, with adaptive dark/light CSS.',
      secondaryLive: 'Visit live site',
      secondarySource: 'View source on GitHub',
      roadmapTitle: 'Private repositories & UCSUR engineering lab',
      roadmapDesc:
        'Data structures & algorithms in C++ and Python, Google Workspace workflows, and AI-assisted prototypes currently maintained in private repositories.',
    },
    stack: {
      sectionPath: 'cat ~/skills.json',
      sectionTitle: 'Technical Stack & Focus',
      sectionLead:
        'Tools and engineering habits I rely on daily to take ideas from prototype to clean, tested software.',
    },
    journey: {
      sectionPath: 'git log --graph --oneline',
      sectionTitle: 'Education & Journey',
      sectionLead:
        'Combining formal Software Engineering coursework with independent mobile product development.',
    },
    contact: {
      sectionPath: './connect.sh --paul',
      sectionTitle: 'Let’s Connect',
      sectionLead:
        'Looking for a product-minded software & mobile developer skilled in React Native, TypeScript, and AI-accelerated workflows? Reach out directly.',
      primaryCardLabel: 'DIRECT CHANNEL',
      sendEmail: 'Send email',
      copyEmail: 'Copy email',
      copied: 'Copied',
      channelsTitle: 'PROFILES & LINKS',
      availabilityLine: 'Lima, Peru (UTC-5) · Remote or hybrid · Fast response',
    },
    footer: {
      builtWith: 'Built with React + Vite + TypeScript · Terminal Edition',
      rights: '© 2026 Paul Cespedes',
    },
  },
};

export const SLIMFILE_FEATURES: SlimFileFeature[] = [
  {
    id: 'compression',
    code: 'MOD_01',
    title: {
      es: 'Compresión Exacta por Peso Objetivo',
      en: 'Exact Target-Size Photo Compression',
    },
    summary: {
      es: 'Calcula dinámicamente objetivos válidos (2 MB hasta 25 KB o tamaño personalizado) según el peso real de cada imagen, con soporte JPEG y WebP.',
      en: 'Dynamically computes valid targets (2 MB down to 25 KB or custom KB/MB) based on actual image size, supporting both JPEG and WebP.',
    },
    metrics: {
      es: ['JPEG & WebP (-30%)', 'Equilibrado / Nitidez / Máx. ahorro', 'Lotes de 10 a 30 fotos'],
      en: ['JPEG & WebP (-30%)', 'Balanced / Sharpness / Max Save', 'Batches of 10–30 photos'],
    },
  },
  {
    id: 'comparator',
    code: 'MOD_02',
    title: {
      es: 'Comparador Visual Antes / Después',
      en: 'Interactive Before / After Comparator',
    },
    summary: {
      es: 'Slider táctil sobre la fotografía con doble toque para zoom, paneo libre y vista instantánea de la imagen original manteniendo pulsado.',
      en: 'Touch-driven split slider with double-tap zoom, free pan navigation, and press-and-hold toggle to verify legibility before saving.',
    },
    metrics: {
      es: ['Zoom doble toque', 'Mantener para ver original', 'Verificación de texto'],
      en: ['Double-tap zoom', 'Press-and-hold original', 'Document legibility check'],
    },
  },
  {
    id: 'pdf',
    code: 'MOD_03',
    title: {
      es: 'Escáner y Creador de PDF A4',
      en: 'A4 PDF Scanner & Builder',
    },
    summary: {
      es: 'Convierte fotos de galería o capturas de cámara en un único PDF A4 ligero o en calidad original con filtros Color y B&W Escáner.',
      en: 'Turns gallery photos or camera captures into a single lightweight or full-quality A4 PDF with Color and high-contrast B&W Scanner filters.',
    },
    metrics: {
      es: ['Filtro B&W Escáner', 'Rotación & Drag-to-reorder', 'Carrusel y cuadrícula'],
      en: ['B&W Scanner filter', 'Rotate & drag-to-reorder', 'Carousel & grid views'],
    },
  },
  {
    id: 'ui-history',
    code: 'MOD_04',
    title: {
      es: 'UI Liquid Glass, Historial y Accesibilidad',
      en: 'Liquid Glass UI, History & Accessibility',
    },
    summary: {
      es: 'Barra flotante con blur nativo real, píldora elástica táctil, 6 colores de acento, historial con espacio ahorrado y soporte Reduce Motion.',
      en: 'Floating native-blur tab bar with elastic pill gesture, 6 accent colors, local space-saved history with auto-cleanup, and Reduce Motion support.',
    },
    metrics: {
      es: ['expo-blur + BlurTargetView', 'Reduce Motion & Hápticos', 'Tablets & Auto-limpieza'],
      en: ['expo-blur + BlurTargetView', 'Reduce Motion & Haptics', 'Tablets & Auto-cleanup'],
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
      es: 'Punto de entrada: orquesta proveedores de contexto, layout responsive para móviles/tablets y navegación por pestañas con barra Liquid Glass.',
      en: 'Root entry point: orchestrates context providers, responsive phone/tablet layout, and Liquid Glass tab navigation.',
    },
  },
  {
    id: 'app-json',
    name: 'app.json',
    path: 'app.json',
    kind: 'file',
    depth: 0,
    tag: 'CNG',
    summary: {
      es: 'Configuración nativa Continuous Native Generation (Android/iOS): Photo Picker, bloqueo de permisos multimedia amplios, AdMob y Splash adaptativo.',
      en: 'Continuous Native Generation config (Android/iOS): Photo Picker setup, blocked legacy media permissions, AdMob, and adaptive Splash Screen.',
    },
  },
  {
    id: 'eas-json',
    name: 'eas.json',
    path: 'eas.json',
    kind: 'file',
    depth: 0,
    tag: 'CI/CD',
    summary: {
      es: 'Perfiles de compilación EAS Build para development (expo-dev-client), preview (APK interno) y production (.aab con autoIncrement para Google Play).',
      en: 'EAS Build profiles covering development (expo-dev-client), preview (internal APK), and production (.aab with autoIncrement for Google Play).',
    },
  },
  {
    id: 'threat-model',
    name: 'THREAT-MODEL.md',
    path: 'THREAT-MODEL.md',
    kind: 'file',
    depth: 0,
    tag: 'security',
    summary: {
      es: 'Modelo de amenazas documentado: controles de aislamiento local, limpieza de metadatos EXIF/GPS y mitigación de permisos innecesarios.',
      en: 'Documented threat model detailing local-only isolation, EXIF/GPS sanitization, and least-privilege Android permission controls.',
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
      es: 'Pantallas principales del flujo de usuario diseñadas con foco en ergonomía táctil y estados claros.',
      en: 'Core user-flow screens engineered for fast touch ergonomics and crisp visual feedback.',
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
      es: 'Sistema visual reutilizable: superficies de cristal nativo, comparador interactivo de imágenes, carruseles de miniaturas, animaciones y modales.',
      en: 'Reusable UI system: native glass surfaces, interactive before/after comparison modal, thumbnail carousels, micro-animations, and dialogs.',
    },
    items: [
      'FloatingTabBar',
      'GlassSurface',
      'GlassIndicator',
      'ImageThumbnailCarousel',
      'ImageComparisonModal',
      'HistoryView',
      'SettingsView',
    ],
  },
  {
    id: 'src-hooks',
    name: 'src/hooks/',
    path: 'src/hooks/',
    kind: 'folder',
    depth: 1,
    tag: 'state',
    summary: {
      es: 'Hooks personalizados que desacoplan la lógica de compresión, generación de PDF, selección multimedia y accesibilidad.',
      en: 'Custom hooks decoupling image compression pipelines, PDF building, media picking, and Reduce Motion accessibility.',
    },
    items: ['useImageCompressor', 'usePdfGenerator', 'useImagePicker', 'useReduceMotion'],
  },
  {
    id: 'src-services',
    name: 'src/services/',
    path: 'src/services/',
    kind: 'folder',
    depth: 1,
    tag: 'engine',
    summary: {
      es: 'Motores de dominio y adaptadores nativos para compresión binaria precisa, creación de PDF, galería, almacenamiento, anuncios y hápticos.',
      en: 'Domain engines and native adapters for target-size compression, PDF synthesis, gallery export, persistence, ads, and haptics.',
    },
    items: [
      'compressorEngine',
      'pdfEngine',
      'galleryService',
      'storageService',
      'adService',
      'hapticsService',
    ],
  },
  {
    id: 'src-context',
    name: 'src/context/',
    path: 'src/context/',
    kind: 'folder',
    depth: 1,
    tag: 'providers',
    summary: {
      es: 'Estado global ligero para temas dinámicos (6 acentos), preferencias de compresión/caché y pases desbloqueables.',
      en: 'Lightweight global state managing dynamic themes (6 accents), compression/cache settings, and rewarded batch passes.',
    },
    items: ['ThemeContext', 'SettingsContext', 'ProContext'],
  },
  {
    id: 'src-utils',
    name: 'src/utils/ & theme/ & types/',
    path: 'src/utils/',
    kind: 'folder',
    depth: 1,
    tag: 'core',
    summary: {
      es: 'Cálculo determinístico de opciones de peso objetivo cubierto con pruebas unitarias Jest, tokens visuales Apple HIG y tipos TypeScript estrictos.',
      en: 'Deterministic target-size option utilities backed by Jest unit tests, Apple HIG typography/visual tokens, and strict domain types.',
    },
    items: ['targetOptions (+ Jest tests)', 'Apple HIG tokens', 'Strict domain types'],
  },
];

export const SLIMFILE_STACK_ROWS: StackRow[] = [
  {
    layer: { es: 'Framework', en: 'Framework' },
    tech: 'Expo SDK 58 · React Native 0.88 · React 19.3 · TypeScript Strict',
  },
  {
    layer: { es: 'UI & Cristal Nativo', en: 'Native Glass UI' },
    tech: 'expo-blur · expo-splash-screen · expo-status-bar · expo-system-ui · lucide-react-native · react-native-svg',
  },
  {
    layer: { es: 'Media & Motor PDF', en: 'Media & PDF Engine' },
    tech: 'expo-image-manipulator · expo-image-picker · expo-print · expo-file-system · expo-media-library · expo-sharing',
  },
  {
    layer: { es: 'Persistencia & Updates', en: 'Persistence & OTA' },
    tech: '@react-native-async-storage/async-storage · expo-updates',
  },
  {
    layer: { es: 'Monetización & Privacidad', en: 'Monetization & UMP' },
    tech: 'react-native-google-mobile-ads (Rewarded Ads + Google UMP Consent)',
  },
  {
    layer: { es: 'Pruebas & Calidad', en: 'Testing & QA' },
    tech: 'Jest (jest-expo) · ESLint (eslint-config-expo) · TypeScript (tsc --noEmit)',
  },
];

export const SLIMFILE_QA_COMMANDS = [
  'npx tsc --noEmit',
  'npx expo lint',
  'npx jest --no-cache src/',
  'npx expo-doctor',
];

export const SLIMFILE_EAS_COMMANDS = [
  'npx eas-cli@latest build --platform android --profile development',
  'npx eas-cli@latest build --platform android --profile preview',
  'npx eas-cli@latest build --platform android --profile production',
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'mobile',
    index: '01',
    command: 'skills --mobile',
    title: {
      es: 'Desarrollo Mobile & Frontend',
      en: 'Mobile & Frontend Engineering',
    },
    description: {
      es: 'Arquitectura de apps móviles nativas con foco en rendimiento, fluidez de animaciones, accesibilidad y despliegue continuo.',
      en: 'Native mobile app architecture focused on performance, fluid UI motion, accessibility, and continuous native builds.',
    },
    tags: [
      'React Native',
      'Expo SDK 58',
      'TypeScript (Strict)',
      'React 19',
      'EAS Build / CNG',
      'Liquid Glass (expo-blur)',
      'HTML5 / CSS3',
      'Vite',
    ],
  },
  {
    id: 'languages',
    index: '02',
    command: 'skills --core-lang',
    title: {
      es: 'Lenguajes de Programación',
      en: 'Core Programming Languages',
    },
    description: {
      es: 'Base algorítmica y de sistemas combinada con desarrollo moderno tipado y scripting versátil.',
      en: 'Systems and algorithmic foundations paired with strongly-typed product engineering and versatile scripting.',
    },
    tags: ['TypeScript', 'Python', 'C++', 'JavaScript (ES2022+)'],
  },
  {
    id: 'ai-workspace',
    index: '03',
    command: 'skills --ai-ops',
    title: {
      es: 'Desarrollo con IA & Google Workspace',
      en: 'AI-Assisted Dev & Google Workspace',
    },
    description: {
      es: 'Flujos de ingeniería acelerados con IA (diseño, refactorización, testing y prototyping) junto con amplio dominio técnico de Google Workspace.',
      en: 'AI-accelerated engineering workflows (architecture, refactoring, testing, rapid prototyping) plus deep technical fluency in Google Workspace.',
    },
    tags: [
      'Desarrollo con IA',
      'Flujos Agénticos',
      'Prompt & Context Engineering',
      'Google Workspace',
      'Automatización & Productividad',
    ],
  },
  {
    id: 'quality',
    index: '04',
    command: 'skills --systems',
    title: {
      es: 'Arquitectura, Calidad & Privacidad',
      en: 'Architecture, QA & Privacy',
    },
    description: {
      es: 'Diseño local-first, pruebas unitarias automatizadas, seguridad documentada y cumplimiento para distribución en tiendas.',
      en: 'Local-first architecture, automated unit testing, threat modeling, and app-store privacy compliance.',
    },
    tags: [
      'Local-First Architecture',
      'Threat Modeling',
      'Jest (jest-expo)',
      'ESLint',
      'Google Play Console',
      'AdMob + Google UMP',
      'Git & GitHub Pages',
    ],
  },
];

export const TIMELINE_COMMITS: TimelineCommit[] = [
  {
    hash: 'a94f21c',
    branch: 'HEAD -> main',
    date: { es: '2026 · Actualidad', en: '2026 · Present' },
    title: {
      es: 'Creador & Desarrollador Principal de SlimFile',
      en: 'Creator & Lead Developer of SlimFile',
    },
    org: {
      es: 'MainSwift · Google Play Closed Beta',
      en: 'MainSwift · Google Play Closed Beta',
    },
    summary: {
      es: 'Diseño y desarrollo end-to-end de una app Android 100% local-first para compresión exacta de imágenes y creación de PDF A4, incluyendo arquitectura modular, pruebas unitarias, Liquid Glass UI y cumplimiento legal/privacidad.',
      en: 'End-to-end architecture and development of a 100% local-first Android app for exact image compression and A4 PDF creation—covering modular engines, Jest tests, Liquid Glass UI, and Google Play privacy compliance.',
    },
    highlights: {
      es: [
        'Expo SDK 58 + React Native 0.88 + TypeScript estricto',
        'Pipeline EAS Build (CNG) con perfiles development, preview y production',
        'Modelo de amenazas propio (THREAT-MODEL.md) y permisos mínimos Photo Picker',
      ],
      en: [
        'Expo SDK 58 + React Native 0.88 + Strict TypeScript',
        'EAS Build (CNG) pipeline across development, preview, and production profiles',
        'Dedicated Threat Model (THREAT-MODEL.md) and minimal Photo Picker permissions',
      ],
    },
  },
  {
    hash: '7c31e08',
    branch: 'origin/ucsur',
    date: { es: 'En curso · 5.º Ciclo', en: 'In Progress · 5th Term' },
    title: {
      es: 'Estudiante de Ingeniería de Software',
      en: 'B.Sc. Software Engineering Student',
    },
    org: {
      es: 'Universidad Científica del Sur (UCSUR) · Lima, Perú',
      en: 'Universidad Científica del Sur (UCSUR) · Lima, Peru',
    },
    summary: {
      es: 'Formación universitaria en ingeniería de software, algoritmos y estructuras de datos con C++ y Python, diseño de sistemas y buenas prácticas de desarrollo.',
      en: 'University software engineering curriculum grounded in algorithms and data structures with C++ and Python, systems design, and engineering best practices.',
    },
    highlights: {
      es: [
        'Fundamentos en C++, Python y arquitectura de software',
        'Aplicación directa de ingeniería formal en proyectos reales',
      ],
      en: [
        'Foundations in C++, Python, and software architecture',
        'Translating formal engineering concepts directly into shipping products',
      ],
    },
  },
  {
    hash: '4b19d42',
    date: { es: 'Enfoque continuo', en: 'Ongoing focus' },
    title: {
      es: 'Desarrollo con IA & Ecosistema Google Workspace',
      en: 'AI-Assisted Development & Google Workspace',
    },
    org: {
      es: 'Productividad Técnica & Flujos Modernos',
      en: 'Technical Productivity & Modern Workflows',
    },
    summary: {
      es: 'Dominio amplio de Google Workspace y adopción práctica de herramientas de IA para acelerar diseño, documentación, QA y entregas de software de alta calidad.',
      en: 'Deep hands-on expertise in Google Workspace paired with practical AI tooling to accelerate architecture, documentation, QA, and high-quality software delivery.',
    },
    highlights: {
      es: [
        'Integración responsable de IA en el ciclo completo de ingeniería',
        'Amplio conocimiento técnico y operativo de Google Workspace',
      ],
      en: [
        'Disciplined AI integration across the full engineering lifecycle',
        'Broad technical and operational mastery of Google Workspace',
      ],
    },
  },
];
