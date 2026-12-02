export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  caption: string;
  detail: string;
}

export type ServiceCategory = 'todos' | 'clinica' | 'unas' | 'familia';

export type BeforeIssueType =
  | 'fungal'
  | 'ingrown'
  | 'diabetic'
  | 'callus'
  | 'wart'
  | 'nail-align'
  | 'family'
  | 'orthotic'
  | 'hydration'
  | 'pedicure';

export interface PodiatryService {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceCategory, 'todos'>;
  categoryLabel: string;
  summary: string;
  benefit: string;
  duration: string;
  featured?: boolean;
  whatsappText: string;
  image: string;
  imageAlt: string;
  imageFocusClass?: string;
  beforeIssueType: BeforeIssueType;
  hotspotX: number; // percentage 0..100 where the main treated zone sits
  hotspotY: number; // percentage 0..100 where the main treated zone sits
  beforeConditionTitle: string;
  beforeConditionNotes: string;
  afterResultTitle: string;
  afterResultNotes: string;
  procedureSteps: string[];
}

export interface ClinicPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export interface FaqOption {
  id: string;
  label: string;
  answer: string[];
  action?: {
    label: string;
    type: 'whatsapp' | 'booking' | 'maps';
    whatsappMessage?: string;
  };
}

export const CLINIC_INFO = {
  brandName: 'Podología Nelly',
  tagline: 'Pies Sanos Para Toda La Familia',
  slogan: 'Deja tus pies en las manos de los mejores',
  whatsappDisplay: '943 574 731',
  whatsappRaw: '51943574731',
  landlineDisplay: '(01) 502 5485',
  address: 'Av. Ruiseñores 504, Santa Anita',
  district: 'Santa Anita, Lima — Perú',
  scheduleWeekdays: 'Lunes a Sábado: 9:00 a.m. – 8:00 p.m.',
  scheduleSunday: 'Domingos: Previa coordinación por WhatsApp',
  payments: ['Visa', 'Mastercard', 'Yape', 'Plin', 'Efectivo'],
  googleMapsUrl:
    'https://www.google.com/maps?sca_esv=681b10b184f18b33&udm&fvr=1&pvq=Cg0vZy8xMWd4X24yang5Ig8KCXBvZG9sb2dpYRACGAOJAbWKm2vcpX5U&lqi=Cglwb2RvbG9naWGSAQ5tZWRpY2FsX2NlbnRlcg&vet=10CAAQoqAOahcKEwiY8-ulsbOYAxUAAAAAHQAAAAAQLg..i&cs=1&um=1&ie=UTF-8&fb=1&gl=pe&sa=X&ftid=0x9105c662f1cb77ef:0x547ea5dc6b9b8ab5',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Av.+Ruise%C3%B1ores+504,+Santa+Anita,+Lima,+Peru&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappRaw}?text=${encodeURIComponent(message)}`;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'cuidado-clinico',
    image: 'src/assets/images/hero_podologia_cuidado_1796169794019.jpg',
    alt: 'Especialista de Podología Nelly realizando evaluación podológica delicada y personalizada',
    caption: 'Atención clínica sin dolor',
    detail: 'Evaluación inicial gratuita con especialistas certificadas',
  },
  {
    id: 'tecnologia-laser',
    image: 'src/assets/images/hero_podologia_laser_1796169795466.jpg',
    alt: 'Consultorio moderno de podología con equipamiento láser e instrumental esterilizado',
    caption: 'Tratamiento láser y bioseguridad',
    detail: 'Instrumental esterilizado y tecnología eficaz contra hongos',
  },
  {
    id: 'bienestar-familiar',
    image: 'src/assets/images/hero_podologia_familia_1796169793835.jpg',
    alt: 'Pies saludables caminando con alivio y bienestar en un entorno luminoso y tranquilo',
    caption: 'Pies sanos para toda la familia',
    detail: 'Niños, adultos, deportistas, pie diabético y adulto mayor',
  },
];

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'todos', label: 'Todos los servicios' },
  { id: 'clinica', label: 'Clínica y Láser' },
  { id: 'unas', label: 'Uñas y Piel' },
  { id: 'familia', label: 'Familia y Bienestar' },
];

export const PODIATRY_SERVICES: PodiatryService[] = [
  {
    id: 'hongos-laser',
    index: '01',
    title: 'Tratamiento de Hongos con Láser (Uñas y Piel)',
    category: 'clinica',
    categoryLabel: 'Clínica y Láser',
    summary:
      'Eliminación progresiva de onicomicosis y hongos dérmicos mediante aplicación láser de precisión, sin dañar el tejido sano ni requerir reposo.',
    benefit: 'Protocolo indoloro con seguimiento clínico personalizado.',
    duration: '30 – 45 min',
    featured: true,
    whatsappText:
      'Hola Podología Nelly, deseo agendar una consulta gratuita para el Tratamiento de Hongos con Láser.',
    image: 'src/assets/images/svc_laser_hongos_1796228423672.jpg',
    imageAlt:
      'Especialista aplicando láser terapéutico de precisión sobre la uña del pie en Podología Nelly',
    beforeIssueType: 'fungal',
    hotspotX: 52,
    hotspotY: 51,
    beforeConditionTitle: 'Antes: Uña opaca con onicomicosis y engrosamiento',
    beforeConditionNotes:
      'Lámina ungueal amarillenta, engrosada y debilitada por presencia fúngica persistente.',
    afterResultTitle: 'Después: Lámina ungueal limpia, sana y regenerada',
    afterResultNotes:
      'Crecimiento de uña translúcida, libre de infección fúngica y con tejido periungueal revitalizado.',
    procedureSteps: [
      'Evaluación diagnóstica sin costo y limpieza profiláctica de la zona afectada.',
      'Aplicación focalizada de luz láser térmica que inactiva el hongo bajo la uña sin dolor.',
      'Control progresivo del crecimiento de la uña nueva y pautas de prevención en casa.',
    ],
  },
  {
    id: 'extraccion-unero',
    index: '02',
    title: 'Extracción de Uñero (Onicocriptosis)',
    category: 'clinica',
    categoryLabel: 'Clínica y Láser',
    summary:
      'Alivio inmediato de uñas encarnadas inflamadas o dolorosas con técnica podológica delicada y estricta asepsia para evitar recaídas.',
    benefit: 'Descanso inmediato al caminar desde la primera sesión.',
    duration: '30 min',
    featured: true,
    whatsappText:
      'Hola Podología Nelly, necesito atención para Extracción de Uñero. ¿Qué horarios tienen disponibles?',
    image: 'src/assets/images/svc_extraccion_unero_1796228428400.jpg',
    imageAlt:
      'Podóloga liberando con delicadeza el borde lateral de una uña encarnada con instrumental esterilizado',
    beforeIssueType: 'ingrown',
    hotspotX: 52,
    hotspotY: 53,
    beforeConditionTitle: 'Antes: Borde lateral inflamado y espícula incrustada',
    beforeConditionNotes:
      'Enrojecimiento periungueal, presión dolorosa al caminar e inflamación en el surco lateral.',
    afterResultTitle: 'Después: Surco liberado, desinflamado y sin dolor',
    afterResultNotes:
      'Retiro limpio de la espícula incrustada, descompresión inmediata y curación antiséptica.',
    procedureSteps: [
      'Asepsia clínica profunda y preparación indolora del canal lateral afectado.',
      'Extracción precisa únicamente de la espícula incrustada conservando la estética de la uña.',
      'Aplicación de curación desinflamante y guía de corte preventivo.',
    ],
  },
  {
    id: 'pie-diabetico',
    index: '03',
    title: 'Tratamiento y Cuidado de Pie Diabético',
    category: 'clinica',
    categoryLabel: 'Clínica y Láser',
    summary:
      'Evaluación preventiva, corte clínico de uñas, control de sensibilidad y curación especializada para proteger la integridad del pie en pacientes con diabetes.',
    benefit: 'Protocolo preventivo seguro con instrumental esterilizado.',
    duration: '45 min',
    whatsappText:
      'Hola Podología Nelly, deseo información y cita para el Tratamiento de Pie Diabético.',
    image: 'src/assets/images/svc_pie_diabetico_1796228429615.jpg',
    imageAlt:
      'Especialista realizando evaluación preventiva de sensibilidad y cuidado de pie diabético en adulto mayor',
    beforeIssueType: 'diabetic',
    hotspotX: 51,
    hotspotY: 56,
    beforeConditionTitle: 'Antes: Resequedad severa y zonas de hiperpresión plantar',
    beforeConditionNotes:
      'Piel frágil con riesgo de microfisuras, hiperqueratosis y sensibilidad disminuida.',
    afterResultTitle: 'Después: Piel íntegra, protegida y libre de puntos de riesgo',
    afterResultNotes:
      'Planta suave, uñas cortadas con técnica atraumática y circulación periférica estimulada.',
    procedureSteps: [
      'Evaluación de sensibilidad protectora, pulsos y estado de la piel plantar.',
      'Corte anatómico de uñas y deslaminación atraumática sin riesgo de heridas.',
      'Hidratación dermo-protectora y educación preventiva personalizada.',
    ],
  },
  {
    id: 'profilaxis-callos',
    index: '04',
    title: 'Profilaxis y Exfoliación de Uñas y Callos',
    category: 'unas',
    categoryLabel: 'Uñas y Piel',
    summary:
      'Limpieza profunda integral: corte correcto de uñas, deslaminación de durezas, callosidades y helomas, finalizando con exfoliación clínica.',
    benefit: 'Devuelve suavidad, higiene y ligereza a ambos pies.',
    duration: '40 min',
    whatsappText:
      'Hola Podología Nelly, quiero reservar una cita de Profilaxis y Exfoliación de Uñas y Callos.',
    image: 'src/assets/images/svc_profilaxis_callos_1796228429792.jpg',
    imageAlt:
      'Podóloga realizando deslaminación clínica de callosidades y profilaxis profunda en la planta del pie',
    beforeIssueType: 'callus',
    hotspotX: 54,
    hotspotY: 56,
    beforeConditionTitle: 'Antes: Hiperqueratosis, durezas amarillentas y aspereza',
    beforeConditionNotes:
      'Acumulación de queratina endurecida en talón y planta que genera ardor o cansancio al apoyar.',
    afterResultTitle: 'Después: Piel renovada, lisa y completamente suave',
    afterResultNotes:
      'Retiro total de callosidades y canales ungueales limpios con sensación inmediata de frescura.',
    procedureSteps: [
      'Higienización, ablandamiento clínico de durezas y limpieza de surcos ungueales.',
      'Deslaminación indolora de hiperqueratosis y núcleos callosos (helomas).',
      'Pulido micrométrico, exfoliación renovadora y masaje hidratante.',
    ],
  },
  {
    id: 'verruga-plantar',
    index: '05',
    title: 'Tratamiento de Verruga Plantar',
    category: 'clinica',
    categoryLabel: 'Clínica y Láser',
    summary:
      'Diagnóstico preciso y manejo focalizado de verrugas plantares ("ojos de pollo") para eliminar la lesión viral y el dolor al apoyar el pie.',
    benefit: 'Tratamiento localizado sin afectar la piel circundante.',
    duration: '30 min',
    whatsappText:
      'Hola Podología Nelly, deseo consultar sobre el Tratamiento de Verruga Plantar.',
    image: 'src/assets/images/svc_laser_hongos_1796228423672.jpg',
    imageAlt:
      'Aplicación clínica focalizada para erradicación de verruga plantar con equipamiento podológico',
    imageFocusClass: 'object-right-bottom',
    beforeIssueType: 'wart',
    hotspotX: 52,
    hotspotY: 52,
    beforeConditionTitle: 'Antes: Lesión hiperqueratósica dolorosa al pisar',
    beforeConditionNotes:
      'Verruga plantar circunscrita que produce dolor punzante al caminar o presionar la zona.',
    afterResultTitle: 'Después: Tejido sano regenerado sin lesión ni molestia',
    afterResultNotes:
      'Erradicación completa de la lesión viral y recuperación de la textura natural de la piel.',
    procedureSteps: [
      'Diferenciación clínica entre heloma (callo) y verruga plantar papilomatosa.',
      'Delaminación superficial indolora y aplicación focalizada del tratamiento erradicador.',
      'Descarga de presión local y seguimiento hasta la regeneración total de la piel.',
    ],
  },
  {
    id: 'alineacion-reconstruccion',
    index: '06',
    title: 'Alineación, Corrección y Reconstrucción de Uñas',
    category: 'unas',
    categoryLabel: 'Uñas y Piel',
    summary:
      'Reeducación ungueal para uñas involutas o deformadas y reconstrucción estética clínica para uñas fracturadas o afectadas por traumatismos.',
    benefit: 'Recupera la forma natural y protege el lecho ungueal.',
    duration: '45 min',
    whatsappText:
      'Hola Podología Nelly, me interesa el servicio de Alineación, Corrección o Reconstrucción de Uñas.',
    image: 'src/assets/images/svc_extraccion_unero_1796228428400.jpg',
    imageAlt:
      'Corrección y reconstrucción estética clínica de la lámina ungueal realizada por especialista',
    imageFocusClass: 'object-center',
    beforeIssueType: 'nail-align',
    hotspotX: 52,
    hotspotY: 53,
    beforeConditionTitle: 'Antes: Uña curvada, fisurada o con pérdida parcial',
    beforeConditionNotes:
      'Curvatura excesiva que presiona los bordes o lámina quebrada tras un golpe o tratamiento previo.',
    afterResultTitle: 'Después: Uña alineada, simétrica y de aspecto natural',
    afterResultNotes:
      'Restauración anatómica del arco ungueal con resinas podológicas biocompatibles.',
    procedureSteps: [
      'Preparación higiénica del lecho y bordes de la uña a corregir o reconstruir.',
      'Colocación de sistema corrector de curvatura (ortonixia) o gel podológico reconstructivo.',
      'Acabado anatómico natural que permite calzar y caminar con total normalidad.',
    ],
  },
  {
    id: 'podologia-ninos-geriatrica',
    index: '07',
    title: 'Podología para Niños y Podología Geriátrica',
    category: 'familia',
    categoryLabel: 'Familia y Bienestar',
    summary:
      'Cuidado adaptado a cada etapa: seguimiento del crecimiento y pisada infantil, y atención delicada de uñas engrosadas y movilidad en adultos mayores.',
    benefit: 'Trato paciente, humano y adaptado a toda la familia.',
    duration: '40 min',
    whatsappText:
      'Hola Podología Nelly, quiero agendar una cita de Podología Infantil o Geriátrica.',
    image: 'src/assets/images/hero_podologia_cuidado_1796169794019.jpg',
    imageAlt:
      'Podóloga brindando atención cálida y delicada a paciente en sillón ergonómico de Podología Nelly',
    beforeIssueType: 'family',
    hotspotX: 58,
    hotspotY: 64,
    beforeConditionTitle: 'Antes: Uñas difíciles de cortar o molestias al caminar',
    beforeConditionNotes:
      'Uñas engrosadas en el adulto mayor o corte inadecuado en niños que causa inflamación.',
    afterResultTitle: 'Después: Pies cuidados con suavidad, seguridad y alivio',
    afterResultNotes:
      'Uñas rebajadas y perfiladas anatómicamente, piel hidratada y pisada cómoda sin dolor.',
    procedureSteps: [
      'Recepción cálida en primer piso de fácil acceso y evaluación adaptada a la edad.',
      'Corte clínico seguro, rebaje indoloro de uñas engrosadas y limpieza suave.',
      'Orientación a la familia sobre calzado adecuado y cuidado preventivo en casa.',
    ],
  },
  {
    id: 'ortesicos-plantillas',
    index: '08',
    title: 'Ortésicos de Silicona y Plantillas Ortopédicas',
    category: 'familia',
    categoryLabel: 'Familia y Bienestar',
    summary:
      'Confección y adaptación de separadores de silicona a medida y plantillas ortopédicas para aliviar juanetes, dedos en garra y sobrecarga plantar.',
    benefit: 'Mejora la postura y distribuye correctamente el apoyo.',
    duration: '40 min',
    whatsappText:
      'Hola Podología Nelly, deseo asesoría sobre Ortésicos de Silicona y Plantillas Ortopédicas.',
    image: 'src/assets/images/svc_ortesicos_plantillas_1796228430703.jpg',
    imageAlt:
      'Adaptación de ortésico de silicona a medida y plantilla ortopédica anatómica en el pie del paciente',
    beforeIssueType: 'orthotic',
    hotspotX: 52,
    hotspotY: 50,
    beforeConditionTitle: 'Antes: Roce interdigital, dedos montados y sobrecarga',
    beforeConditionNotes:
      'Fricción dolorosa entre los dedos, presión en juanete o cansancio por mal reparto del peso.',
    afterResultTitle: 'Después: Alineación confortable y amortiguación a medida',
    afterResultNotes:
      'Separación anatómica suave con silicona médica y soporte plantar equilibrado.',
    procedureSteps: [
      'Análisis biomecánico del apoyo plantar y de la alineación de los dedos.',
      'Moldeado directo de silicona podológica médica o toma de medidas para plantillas.',
      'Prueba inmediata de confort dentro del calzado habitual del paciente.',
    ],
  },
  {
    id: 'reflexologia-ozonoterapia',
    index: '09',
    title: 'Reflexología Podal, Hidratación y Ozonoterapia',
    category: 'familia',
    categoryLabel: 'Familia y Bienestar',
    summary:
      'Sesiones terapéuticas de descarga y circulación mediante reflexología podal, hidratación profunda de talones agrietados y terapia con ozono.',
    benefit: 'Alivia pies cansados, mejora la oxigenación y repara la piel.',
    duration: '45 min',
    whatsappText:
      'Hola Podología Nelly, me gustaría reservar Reflexología Podal, Hidratación u Ozonoterapia.',
    image: 'src/assets/images/svc_reflexologia_pedicure_1796228431387.jpg',
    imageAlt:
      'Sesión terapéutica de reflexología podal e hidratación profunda realizada por especialista',
    beforeIssueType: 'hydration',
    hotspotX: 55,
    hotspotY: 55,
    beforeConditionTitle: 'Antes: Talones resecos, grietas y fatiga muscular',
    beforeConditionNotes:
      'Piel deshidratada con fisuras en el talón, pesadez circulatoria y tensión acumulada.',
    afterResultTitle: 'Después: Piel elástica, nutrida y descanso profundo',
    afterResultNotes:
      'Sellado de grietas, hidratación intensiva con activos clínicos y relajación articular.',
    procedureSteps: [
      'Oxigenación y desinfección mediante ozonoterapia podológica.',
      'Aplicación de activos emolientes de hidratación profunda para reparar talones.',
      'Masaje de reflexología podal que estimula puntos reflejos y circulación.',
    ],
  },
  {
    id: 'pedicure-manicure',
    index: '10',
    title: 'Pedicure y Manicure Clínico',
    category: 'unas',
    categoryLabel: 'Uñas y Piel',
    summary:
      'Embellecimiento saludable realizado bajo estándares podológicos de higiene, priorizando la salud cutánea y un acabado impecable.',
    benefit: 'Estética limpia con bioseguridad garantizada.',
    duration: '45 min',
    whatsappText:
      'Hola Podología Nelly, quiero agendar una cita para Pedicure o Manicure Clínico.',
    image: 'src/assets/images/svc_profilaxis_callos_1796228429792.jpg',
    imageAlt:
      'Acabado clínico impecable de uñas y piel en servicio de pedicure clínico en Podología Nelly',
    imageFocusClass: 'object-top',
    beforeIssueType: 'pedicure',
    hotspotX: 67,
    hotspotY: 28,
    beforeConditionTitle: 'Antes: Cutículas resecas, bordes irregulares y opacidad',
    beforeConditionNotes:
      'Uñas con desgaste superficial, piel periungueal reseca y falta de uniformidad.',
    afterResultTitle: 'Después: Acabado estético impecable con salud clínica',
    afterResultNotes:
      'Uñas perfiladas, contornos limpios sin cortes agresivos y piel luminosa e hidratada.',
    procedureSteps: [
      'Asepsia completa y trabajo delicado de contornos sin lesionar la cutícula protectora.',
      'Perfilado anatómico, pulido de la superficie ungueal y exfoliación suave.',
      'Nutrición intensiva de uñas y piel con instrumental 100% esterilizado.',
    ],
  },
];

export const CLINIC_PHOTOS: ClinicPhoto[] = [
  {
    id: 'banner-marca',
    src: 'assets/aistudio/image_408ad9e7.png',
    alt: 'Banner oficial de Podología Nelly — Pies sanos para toda la familia, Av. Ruiseñores 504 Santa Anita, 943 574 731',
    title: 'Identidad Podología Nelly',
    caption: 'Cuidado podológico especializado en Av. Ruiseñores 504, Santa Anita.',
  },
  {
    id: 'fachada-completa',
    src: 'assets/aistudio/image_c61010c6.png',
    alt: 'Fachada exterior de Podología Nelly en Av. Ruiseñores 504 con listado completo de servicios podológicos',
    title: 'Nuestro consultorio en Santa Anita',
    caption: 'Acceso directo a nivel de calle con señalética clara de todos los tratamientos.',
  },
  {
    id: 'letrero-principal',
    src: 'assets/aistudio/image_42b52a38.png',
    alt: 'Letrero luminoso principal de Podología Nelly Pies Sanos Para Toda La Familia',
    title: 'Fácil de ubicar en Av. Ruiseñores',
    caption: 'Reconoce nuestro letrero principal a pocos pasos de los paraderos de Santa Anita.',
  },
  {
    id: 'ingreso-pagos',
    src: 'assets/aistudio/image_10acd8de.png',
    alt: 'Puerta de ingreso de Podología Nelly mostrando aceptación de Visa, Mastercard, Yape y Plin',
    title: 'Ingreso cómodo y múltiples medios de pago',
    caption: 'Aceptamos Visa, Mastercard, Yape, Plin y efectivo para tu comodidad.',
  },
];

export const CHATBOT_FAQS: FaqOption[] = [
  {
    id: 'consulta-precio',
    label: '¿La consulta o evaluación tiene costo?',
    answer: [
      'En Podología Nelly la consulta y evaluación podológica inicial es totalmente GRATIS.',
      'Durante la revisión evaluamos el estado de tus uñas y piel, te explicamos el tratamiento más adecuado y te brindamos el presupuesto exacto antes de iniciar cualquier procedimiento.',
    ],
    action: {
      label: 'Solicitar mi consulta gratis',
      type: 'whatsapp',
      whatsappMessage:
        'Hola Podología Nelly, vi en su web que la consulta inicial es gratis. Quisiera agendar una evaluación.',
    },
  },
  {
    id: 'servicios-lista',
    label: '¿Qué servicios podológicos ofrecen?',
    answer: [
      'Atendemos a toda la familia con tratamientos clínicos completos: tratamiento de hongos con láser (uñas y piel), extracción de uñeros, profilaxis y exfoliación de callos, verruga plantar y pie diabético.',
      'También realizamos alineación y reconstrucción de uñas, podología para niños y adultos mayores, ortésicos de silicona, plantillas ortopédicas, reflexología podal, hidratación profunda, ozonoterapia y pedicure clínico.',
    ],
    action: {
      label: 'Reservar un tratamiento',
      type: 'booking',
    },
  },
  {
    id: 'ubicacion',
    label: '¿Dónde están ubicados y cómo llegar?',
    answer: [
      'Estamos ubicados en Av. Ruiseñores 504, Santa Anita (Lima).',
      'Nuestro consultorio está a nivel de calle con el letrero visible "PODOLOGÍA Nelly — Pies Sanos Para Toda La Familia". Puedes abrir la ruta exacta directamente en Google Maps.',
    ],
    action: {
      label: 'Abrir ubicación en Google Maps',
      type: 'maps',
    },
  },
  {
    id: 'horarios',
    label: '¿Cuál es el horario de atención?',
    answer: [
      'Atendemos de Lunes a Sábado de 9:00 a.m. a 8:00 p.m. en horario corrido para que puedas visitarnos antes o después del trabajo.',
      'Para atención en domingos o feriados, coordinamos previamente vía WhatsApp al 943 574 731.',
    ],
    action: {
      label: 'Consultar disponibilidad hoy',
      type: 'whatsapp',
      whatsappMessage:
        'Hola Podología Nelly, ¿tienen disponibilidad de horario para atenderme hoy?',
    },
  },
  {
    id: 'agendar-cita',
    label: '¿Cómo agendo mi cita por WhatsApp?',
    answer: [
      'Es muy rápido: puedes completar nuestro formulario de Citas Online eligiendo tu servicio, fecha y turno, o escribirnos directamente al WhatsApp 943 574 731 (también atendemos al fijo 502 5485).',
      'Confirmamos tu horario en pocos minutos para evitar tiempos de espera.',
    ],
    action: {
      label: 'Escribir ahora al 943 574 731',
      type: 'whatsapp',
      whatsappMessage:
        'Hola Podología Nelly, deseo agendar una cita podológica. ¿Qué horarios tienen disponibles?',
    },
  },
  {
    id: 'pie-diabetico-familia',
    label: '¿Atienden pie diabético, niños y adulto mayor?',
    answer: [
      'Sí, somos especialistas en atención familiar. Contamos con protocolos dedicados para pie diabético que priorizan la prevención de lesiones e infecciones con instrumental 100% esterilizado.',
      'Además brindamos podología pediátrica para niños y podología geriátrica con trato cuidadoso y sin prisas para adultos mayores.',
    ],
    action: {
      label: 'Agendar atención familiar',
      type: 'booking',
    },
  },
  {
    id: 'dolor-unero-laser',
    label: '¿Duele la extracción de uñeros o el láser?',
    answer: [
      'Trabajamos con técnicas clínicas suaves pensadas para minimizar cualquier molestia. En el tratamiento de hongos con láser solo se percibe una ligera sensación tibia, completamente tolerable y sin recuperación.',
      'En extracción de uñeros actuamos con máxima delicadeza para que sientas alivio inmediato al terminar la sesión.',
    ],
    action: {
      label: 'Consultar mi caso por WhatsApp',
      type: 'whatsapp',
      whatsappMessage:
        'Hola Podología Nelly, tengo una molestia en el pie y quisiera consultar sobre el procedimiento.',
    },
  },
  {
    id: 'medios-pago',
    label: '¿Qué medios de pago aceptan?',
    answer: [
      'Para tu mayor comodidad aceptamos tarjetas Visa y Mastercard (crédito y débito), pagos digitales con Yape y Plin, y efectivo.',
    ],
    action: {
      label: 'Ir a reservar cita',
      type: 'booking',
    },
  },
];
