export type ServiceFrameKey = 'pilates' | 'rehabilitacion' | 'masajes';

export interface ServiceModality {
  title: string;
  subtitle: string;
  summary: string;
  details: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface StudioService {
  id: string;
  title: string;
  frameKey: ServiceFrameKey;
  frameAlt: string;
  tag?: string;
  summary?: string;
  details?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  modalities?: ServiceModality[];
}

export const services: StudioService[] = [
  {
    id: 'pilates-reformer',
    title: 'Pilates Reformer',
    frameKey: 'pilates',
    frameAlt:
      'Alumna realizando extensión en Pilates Reformer con bandas y medias antideslizantes en estudio luminoso.',
    modalities: [
      {
        title: 'Pilates grupal',
        subtitle: 'Cupos reducidos · Modalidad libre o turnos fijos',
        summary:
          'Movimiento consciente en grupos reducidos con acompañamiento personalizado sobre camas Reformer.',
        details: [
          'Seguimiento cercano de tu técnica y alineación en toda la clase',
          'Autogestión de horarios y recuperaciones desde App Sigue Fit',
          'Ideal para sostener una rutina semanal progresiva',
        ],
        ctaLabel: 'Consultar grupal',
        ctaHref:
          'https://wa.me/5493518578170?text=Hola%20LUNARIA%2C%20quiero%20consultar%20por%20Pilates%20Reformer%20grupal.',
      },
      {
        title: 'Pilates terapéutico individual',
        subtitle: 'Sesiones 1 a 1 · Lic. Aguilar Marianella',
        summary:
          'Sesiones individuales enfocadas en tu objetivo o en tu patología, adaptadas a tu ficha médica, embarazo, post-cirugía o lesiones previas.',
        details: [
          'A cargo de Lic. Aguilar Marianella con planificación a medida',
          'Trabajo minucioso de respiración, estabilidad y control motor',
          'Ritmo respetuoso para volver a moverte con confianza',
        ],
        ctaLabel: 'Consultar terapéutico',
        ctaHref:
          'https://wa.me/5493518578170?text=Hola%20LUNARIA%2C%20quiero%20consultar%20por%20Pilates%20terap%C3%A9utico%20con%20Lic.%20Aguilar%20Marianella.',
      },
    ],
  },
  {
    id: 'rehabilitacion-kinesiologica',
    title: 'Rehabilitación Kinesiológica',
    frameKey: 'rehabilitacion',
    frameAlt:
      'Profesional realizando tratamiento de rehabilitación kinesiológica y liberación miofascial en camilla.',
    tag: 'Tratamientos personalizados · Turno previo',
    summary:
      'Tratamientos personalizados para la recuperación de lesiones, mejorar la movilidad y prevenir recaídas, con acompañamiento profesional en cada etapa de tu recuperación.',
    details: [
      'Evaluación inicial del cuadro clínico y movilidad articular',
      'Integración progresiva de ejercicios asistidos en el estudio',
      'Acompañamiento profesional en cada etapa de tu recuperación',
    ],
    ctaLabel: 'Solicitar turno',
    ctaHref:
      'https://wa.me/5493518578170?text=Hola%20LUNARIA%2C%20quisiera%20consultar%20por%20Rehabilitaci%C3%B3n%20Kinesiol%C3%B3gica.',
  },
  {
    id: 'masajes',
    title: 'Masajes relajantes / descontracturantes',
    frameKey: 'masajes',
    frameAlt:
      'Terapia manual y masajes relajantes y descontracturantes realizados por profesional en sala tranquila.',
    tag: 'Terapia manual realizada por Lic. Kinesiología',
    summary:
      'Sesiones enfocadas en liberar tensiones, reducir el estrés y mejorar tu bienestar.',
    details: [
      'Terapia manual realizada por Lic. en Kinesiología',
      'Masajes relajantes, descontracturantes y descarga muscular',
      'Ambiente cálido y reservado en nuestro estudio de Nueva Córdoba',
    ],
    ctaLabel: 'Reservar sesión',
    ctaHref:
      'https://wa.me/5493518578170?text=Hola%20LUNARIA%2C%20quisiera%20consultar%20horarios%20para%20Masajes.',
  },
];
