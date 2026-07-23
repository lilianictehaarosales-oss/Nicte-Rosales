import { Article, ServiceItem } from './types';

export const PROFILE_DATA = {
  name: 'Lilia Nicte-Haa Rosales Pérez',
  title: 'Consultor Educativo',
  subtitle: 'Especialista en Ciencias Sociales',
  email: 'contacto@academicexpert.edu',
  phone: '+34 900 000 000',
  location: 'Madrid, España',
  quote: '"La educación no es solo transferencia de datos, es la formación del criterio para interpretar el mundo."',
  mainPhoto: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMggem4uV4ofVk4VldgJGT3RbblkcHG2kTDPR57fnWbjshQM47_j7j9orU_lQQpfqu1SCH9ebfVMjLpEimJztBGqZUOZq-fM8YiQ_yUrKPbR77xqAZPHbpD-9Pu8U0xsj6tvlMZtYq-xJh5BbYZ6AxJrwtPDtcT2-hHFQVEyteobKw1X0WKUyF2N70oCqXbxtieZ5ps-tvMmJsOYeUeqBDDMfiRgYe_rJ3PqotpaZ1uo0VyLJUh6Js_259u4fERkwJrAydwBIqXutH',
  portraitPhoto: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC58oqClI6MXvxZqAcbQIqE1dObUzpsUzHwZ6zkcoMu6w6GbhPeaY8FlcGKiP2YAsAXfQJMPxRuOu7Tk0xkDnw5DzXCtBo1N96kU_5qO_ba25KzhTuVyBYO0WkdHjJJmH-bEgIhKZ054wvWqkLsRR8zhKMZnrDg80qtyTB5pEJ1vcVTZH0AbxAgq-NNm473O71FFFFq1a5ynL4bZvJs56n2q-U0Ant85o1Nw0iFdlr3eth6RGHi6wk8rDGxsQw-gXyBDGxZE4vr9WR9',
  degrees: [
    {
      degree: 'Lic. en Criminología',
      institution: 'Universidad Villasunción'
    },
    {
      degree: 'Maestría en Competencias para la Formación Docente',
      institution: 'ENRJSM'
    },
    {
      degree: 'Pasante en Lic. en Educación',
      institution: 'CUOP'
    }
  ],
  focusAreas: ['Ciencias Sociales', 'Comunicación', 'Didáctica Crítica'],
  purpose: `Mi trayectoria se define por la intersección entre el análisis riguroso de la conducta humana y la arquitectura de procesos de aprendizaje significativos. Con una base sólida en Criminología y una especialización profunda en Formación Docente, mi visión trasciende la mera instrucción.

Entiendo la educación como una herramienta de transformación social. Mi enfoque en las Ciencias Sociales y la Comunicación permite desglosar estructuras complejas para hacerlas accesibles, fomentando un pensamiento crítico que es vital en el panorama académico contemporáneo.`,
  stats: [
    { value: '15+', label: 'Años de Experiencia' },
    { value: '200+', label: 'Instituciones' },
    { value: '1.2k', label: 'Docentes Formados' },
    { value: '150+', label: 'Publicaciones' }
  ]
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'diseno-curricular',
    title: 'Diseño Curricular',
    icon: 'architecture',
    shortDescription: 'Adaptación integral de programas académicos enfocada en el desarrollo de competencias actuales y resultados de aprendizaje medibles.',
    fullDescription: 'El diseño curricular moderno requiere equilibrar las tendencias epistemológicas contemporáneas con las exigencias del mercado laboral y social. Diseñamos mallas curriculares integrales, flexibles y orientadas al aprendizaje por competencias.',
    outcomes: [
      'Alineación estratégica con normas internacionales de acreditación.',
      'Sistemas de evaluación del aprendizaje basados en rúbricas y desempeños.',
      'Modelos pedagógicos híbridos e interdisciplinarios.'
    ]
  },
  {
    id: 'formacion-docente',
    title: 'Formación Docente',
    icon: 'school',
    shortDescription: 'Capacitación avanzada en metodologías activas, comunicación asertiva y herramientas digitales para el ecosistema educativo moderno.',
    fullDescription: 'El docente es el catalizador fundamental del cambio pedagógico. Nuestras intervenciones fortalecen las habilidades didácticas, la inteligencia emocional en el aula y el dominio pedagógico de tecnologías emergentes.',
    outcomes: [
      'Talleres interactivos de microenseñanza y didáctica crítica.',
      'Estrategias de comunicación efectiva y gestión del aula.',
      'Incorportación crítica de herramientas IA y medios digitales en clases.'
    ]
  },
  {
    id: 'consultoria-ccss',
    title: 'Consultoría en Ciencias Sociales',
    icon: 'account_balance',
    shortDescription: 'Fortalecimiento especializado del área académica mediante la revisión de contenidos, investigación y pertinencia disciplinar.',
    fullDescription: 'Proporcionamos asesoramiento de alto nivel para departamentos de sociología, criminología, ciencias políticas y comunicación, asegurando rigor metodológico y pertinencia en la oferta académica.',
    outcomes: [
      'Auditoría y actualización pedagógica de programas teóricos.',
      'Integración de análisis criminológico y conducta social.',
      'Desarrollo de proyectos de investigación de impacto institucional.'
    ]
  }
];

export const ARTICLES_DATA: Article[] = [
  {
    id: 'competencias-formacion-docente',
    title: 'El impacto de las competencias en la formación docente actual.',
    category: 'Innovación Educativa',
    readTime: '12 min lectura',
    date: '18 Jul 2026',
    isFeatured: true,
    excerpt: 'Un análisis profundo sobre la evolución de las metodologías de enseñanza y cómo la inteligencia emocional se ha convertido en el pilar fundamental del liderazgo en el aula del siglo XXI.',
    content: `La formación docente contemporánea atraviesa un cambio de paradigma sin precedentes. La acumulación enciclopédica de conocimientos ha cedido el paso a la consolidación de competencias transversales, donde la capacidad adaptativa y el pensamiento crítico articulan el éxito pedagógico.

### La Triada de la Excelencia Docente

Para liderar aulas en contextos complejos, el perfil docente debe sostenerse en tres dimensiones fundamentales:
1. **Dominio Metodológico:** Capacidad de transitar de la instrucción expositiva a dinámicas centradas en el problema y proyectos colaborativos.
2. **Sensibilidad Psicosocial:** Comprensión de las dinámicas emocionales y cognitivas que atraviesan a los estudiantes.
3. **Pensamiento Crítico Aplicado:** Habilidad para contextualizar los saberes disciplinares en la realidad socioeconómica local y global.

### Resultados Medibles en Instituciones Educativas

Las instituciones que han implementado planes integrales de desarrollo basado en competencias reportan incrementos del 35% en la retención estudiantil y una mejora substancial en los índices de satisfacción docente.`,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDI9Osxrua6c5uX4Qbm7cHulmZ-Tnoo5E_2_sfPUpA1eJ3AB8wBT-KGBv6I-CUtsewUdv8awAijHJhsBZm_1TemshXlIp31t9aGr54qyxp5575KTESmnAMDotAaik9HIQmOJsLqM0tG8021j1GdLjbuR89W4lUzax7KCXeyTjbIkP0EYFhpLdYhaXHxtUpz3D70DLOwU149Y-P0V3DECLyQegNlLo768DRw84gYAj-c9Up0AdkC20lKHvqc2XQ2Kd5N8Whkg3PDushC',
    imageAlt: 'A modern university lecture hall with soft, natural morning light filtering through windows.',
    tags: ['Pedagogía', 'Docencia', 'Soft Skills']
  },
  {
    id: 'sociologia-educacion-era-digital',
    title: 'Sociología de la Educación: Retos de la Era Digital',
    category: 'Ciencias Sociales',
    readTime: '8 min lectura',
    date: '10 Jul 2026',
    excerpt: 'Explorando las nuevas dinámicas de interacción social en entornos de aprendizaje virtuales y el cierre de la brecha digital.',
    content: `El espacio escolar tradicional se ha expandido hacia ecosistemas digitales donde los lazos sociales y las jerarquías de autoridad mutan rápidamente. Analizar este fenómeno desde la sociología crítica resulta indispensable para construir aulas inclusivas.

### Desafíos Fundamentales:
- **Redefinición de la Comunidad de Aprendizaje:** Cómo mantener la empatía y la pertenencia a través de pantallas.
- **Acceso y Desigualdad:** El impacto de la conectividad en la brecha del capital cultural.
- **Ciudadanía Digital Ética:** Formación del pensamiento sociológico frente a la sobreinformación.`,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1H_MMuOAco8sm0SHy09A7tsOxxMt9M10bwPnXCyK4DH3GRWcJ26iOBKUUSH_Dbq-vbpn3NhcuVCeL2tBw8_ooFv6AlZPrdvJ-t-5ACpBv5RtEdAtcfI0uwdwuoYRNDxMRKHrv0BcVOiO5LH2DhH_KEEKZhAhAmRPOldUzVt-4YbzUtDrKMGThzjGLl8DIcznyJxFJdK7CkXmKguvGYQwNFxvsEIYwEOqyYEpU_eFhJJv-D_d4C_brIcgvqjCOCWCcKo5uxC7MUGkq',
    imageAlt: 'Fountain pen resting on a stack of clean academic journals.',
    tags: ['Pedagogía', 'Digital', 'Global']
  },
  {
    id: 'oratoria-liderazgo-academico',
    title: 'Oratoria para el Liderazgo Académico',
    category: 'Comunicación',
    readTime: '6 min lectura',
    date: '02 Jul 2026',
    excerpt: 'Técnicas avanzadas de comunicación para proyectar autoridad y claridad en simposios internacionales y consultorías de alto nivel.',
    content: `La oratoria académica trasciende la elocuencia superficial. Se trata de la articulación rigurosa de conceptos complejos en discursos persuasivos, accesibles e inspiradores.

### Claves del Discurso Directivo:
1. **Estructura Argumentativa:** El uso de marcos lógicos transparentes.
2. **Claridad Conceptual:** Eliminar el reduccionismo sin perder profundidad teórica.
3. **Presencia Ejecutiva:** Postura, tono y resonancia vocal para transmitir solidez institucional.`,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCUnaGLq8PGPZ-cZIa4eWqizw084UVfSiYZ3OSbgJo2v6K17vLu27UrEyIHHMl0ZBzRPz4qSyR-tKioouicrC_61YDWGg6CQ8DOqpDhQVIUOJFX1CMbY-Pmrfhi0HCbuYrqU4L4q7Ow9MbLmnj7GgtmBLrLKcv5jNy5SRmcUs3JXlSjeTvfMEuEllXERLcxDygPijGw0DyGNGFBsxOoZqvhelZ7vxEgdk4cK00qQzRIRJKhFhxbTMzlVW6j3ftYlM48DsX_phE9T51',
    imageAlt: 'Architectural detail showing a sleek staircase with geometric lines.',
    tags: ['Soft Skills', 'Docencia']
  },
  {
    id: 'diseno-curricular-evidencia',
    title: 'Diseño Curricular Basado en Evidencia',
    category: 'Innovación Educativa',
    readTime: '10 min lectura',
    date: '25 Jun 2026',
    excerpt: 'Cómo la analítica de datos está transformando la manera en que estructuramos los programas de formación ejecutiva.',
    content: `Las decisiones académicas basadas en la intuición o la costumbre están siendo reemplazadas por modelos analíticos sustentados en evidencia directa de desempeño y graduación.

### Pasos para un Diseño Basado en Evidencia:
- **Diagnóstico cualitativo y cuantitativo:** Evaluación de brechas entre egreso e inserción laboral.
- **Mapeo de Resultados de Aprendizaje (RAPs):** Trazabilidad de cada asignatura hacia la competencia terminal.
- **Evaluación Continua:** Ajuste dinámico de contenidos según métricas semestrales.`,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCiLnGuQ_nRZeGcRfolIkyujfzRzskURie5edDyz--jfP1w3C9ei-21j7T-RMIH5f67CLXEfZv94DcmT_zxUrC-N-UtoxQZ8vhXCHkDsi7fZEMZeA_23zysWmstuCsBe9quHgp75LxSD4WiIpxHB9Mj3w0zkGuxQWYanVlEaQDJ5mzS2J55NQ0TZOdOw86oQriUKUs_d6a2_wgBWSbmmIJeGeJqJuE3iN6UfYpwmVbcze7ur8J6tOLL-ShRjdUGYIpZpTtXjqaq7M8Q',
    imageAlt: 'Reflective modern glass architecture.',
    tags: ['Pedagogía', 'Global', 'Digital']
  }
];

export const CATEGORIES_WITH_COUNTS = [
  { name: 'Ciencias Sociales', count: 12 },
  { name: 'Comunicación', count: 8 },
  { name: 'Innovación Educativa', count: 24 },
  { name: 'Liderazgo Académico', count: 15 }
];

export const POPULAR_TAGS = ['Pedagogía', 'Digital', 'Soft Skills', 'Global', 'Docencia'];
