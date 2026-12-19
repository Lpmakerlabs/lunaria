export type ServiceFrameKey =
  | 'pilates'
  | 'tpa'
  | 'stretching'
  | 'kinesiopilates'
  | 'rehabilitacion'
  | 'masajes';

export interface ServiceSubcard {
  title: string;
  description: string;
}

export interface StudioService {
  id: string;
  title: string;
  cardSubtitle: string;
  modalTitle: string;
  frameKey?: ServiceFrameKey;
  frameAlt: string;
  tag?: string;
  summary?: string;
  particularNote?: string;
  items?: ServiceSubcard[];
  details?: string[];
  ctaLabel?: string;
  ctaHref?: string;
}

export interface ServiceGroup {
  key: string;
  title: string;
  services: StudioService[];
}

export const serviceGroups: ServiceGroup[] = [
  {
    key: 'clases-grupales',
    title: 'Clases grupales',
    services: [
      {
        id: 'pilates-reformer',
        title: 'Pilates Reformer',
        cardSubtitle: 'Grupal · Cupos reducidos',
        modalTitle: 'Pilates Reformer · Grupal',
        frameKey: 'pilates',
        frameAlt:
          'Alumna realizando extensión en Pilates Reformer con bandas y medias antideslizantes en estudio luminoso.',
        tag: 'Cupos reducidos · Modalidad libre o turnos fijos',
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
        id: 'tpa',
        title: 'TPA',
        cardSubtitle: 'Terapia postural activa',
        modalTitle: 'TPA · Terapia Postural Activa',
        frameKey: 'tpa',
        frameAlt: 'Práctica de Terapia Postural Activa en sala LUNARIA.',
        tag: 'Control postural y alineación en sala',
        summary:
          'Práctica orientada a reorganizar cadenas musculares, activar musculatura profunda y aliviar sobrecargas posturales de la vida diaria.',
        details: [
          'Trabajo consciente de alineación vertebral, pelvis y respiración',
          'Fortalecimiento progresivo de estabilidad y zona media',
        ],
        ctaLabel: 'Consultar por TPA',
        ctaHref:
          'https://wa.me/5493518578170?text=Hola%20LUNARIA%2C%20quiero%20consultar%20por%20TPA%20(Terapia%20Postural%20Activa).',
      },
      {
        id: 'stretching',
        title: 'Stretching',
        cardSubtitle: 'Flexibilidad postural',
        modalTitle: 'Stretching',
        frameKey: 'stretching',
        frameAlt: 'Sesión de Stretching y flexibilidad postural en LUNARIA.',
        tag: 'Flexibilidad, elongación y movilidad articular',
        summary:
          'Sesiones guiadas enfocadas en ganar amplitud articular, soltar tensiones acumuladas y recuperar elasticidad muscular.',
        details: [
          'Estiramientos progresivos adaptados al nivel de cada persona',
          'Ideal como complemento físico o descarga muscular semanal',
        ],
        ctaLabel: 'Consultar Stretching',
        ctaHref:
          'https://wa.me/5493518578170?text=Hola%20LUNARIA%2C%20quiero%20consultar%20por%20Stretching.',
      },
    ],
  },
  {
    key: 'dermatofuncional',
    title: 'Kinesiología Dermatofuncional',
    services: [
      {
        id: 'tratamientos-faciales',
        title: 'Tratamientos faciales',
        cardSubtitle: 'Limpieza profunda · Peeling · Dermaplaning',
        modalTitle: 'Tratamientos faciales',
        frameAlt: 'Espacio reservado para foto de tratamientos faciales en LUNARIA.',
        tag: 'Kinesiología Dermatofuncional',
        items: [
          {
            title: 'Limpieza facial profunda',
            description:
              'Higiene profunda orientada a remover impurezas, desobstruir poros y devolver frescura a la piel.',
          },
          {
            title: 'Limpieza facial + peeling químico',
            description:
              'Renovación celular controlada para unificar textura, atenuar manchas y aportar luminosidad.',
          },
          {
            title: 'Limpieza facial + microneedling',
            description:
              'Estimulación dérmica mediante micropunciones para favorecer la síntesis de colágeno y firmeza.',
          },
          {
            title: 'Limpieza facial + exosomas',
            description:
              'Protocolo regenerativo avanzado enfocado en potenciar la reparación y calidad de la piel.',
          },
          {
            title: 'Limpieza facial + dermaplaning',
            description:
              'Exfoliación física superficial que suaviza la textura cutánea y mejora la absorción de activos.',
          },
        ],
        ctaLabel: 'Consultar tratamiento',
        ctaHref:
          'https://wa.me/5493518578170?text=Hola%20LUNARIA%2C%20quisiera%20consultar%20por%20Tratamientos%20faciales.',
      },
      {
        id: 'tratamientos-corporales',
        title: 'Tratamientos corporales',
        cardSubtitle: 'Drenaje linfático manual · Presoterapia',
        modalTitle: 'Tratamientos corporales',
        frameKey: 'rehabilitacion',
        frameAlt: 'Tratamientos corporales en camilla en LUNARIA.',
        tag: 'Kinesiología Dermatofuncional · Bienestar circulatorio',
        summary:
          'Abordajes orientados a estimular el retorno venoso y linfático, aliviar pesadez y acompañar la recuperación tisular.',
        items: [
          {
            title: 'Drenaje linfático manual',
            description:
              'Maniobras suaves y rítmicas que acompañan el sistema linfático para reducir retención e inflamación.',
          },
          {
            title: 'Presoterapia',
            description:
              'Compresión secuencial controlada ideal para activar la circulación y descansar piernas cansadas.',
          },
        ],
        ctaLabel: 'Consultar tratamiento',
        ctaHref:
          'https://wa.me/5493518578170?text=Hola%20LUNARIA%2C%20quisiera%20consultar%20por%20Tratamientos%20corporales.',
      },
    ],
  },
  {
    key: 'masajes',
    title: 'Masajes',
    services: [
      {
        id: 'masaje-cuerpo-completo',
        title: 'Cuerpo completo',
        cardSubtitle: 'Masajes descontracturantes',
        modalTitle: 'Masaje · Cuerpo completo',
        frameKey: 'masajes',
        frameAlt: 'Masajes descontracturantes de cuerpo completo en LUNARIA.',
        tag: 'Masajes descontracturantes · Terapia manual en camilla',
        summary:
          'Descarga integral de cuello, espalda, brazos y miembros inferiores en una sesión continua enfocada en liberar contracturas y aliviar la sobrecarga muscular.',
        details: [
          'Opción de complementar con ventosas para descompresión miofascial',
        ],
        ctaLabel: 'Reservar sesión',
        ctaHref:
          'https://wa.me/5493518578170?text=Hola%20LUNARIA%2C%20quisiera%20consultar%20horarios%20para%20Masaje%20de%20cuerpo%20completo.',
      },
      {
        id: 'masaje-espalda',
        title: 'Espalda',
        cardSubtitle: 'Masajes descontracturantes',
        modalTitle: 'Masaje · Espalda',
        frameAlt: 'Espacio reservado para foto de masajes de espalda en LUNARIA.',
        tag: 'Masajes descontracturantes · Terapia manual en camilla',
        summary:
          'Abordaje localizado de zona cervical, dorsal y lumbar para liberar rigidez acumulada y aliviar la tensión cotidiana.',
        details: [
          'Opción de complementar con ventosas para descompresión miofascial',
        ],
        ctaLabel: 'Reservar sesión',
        ctaHref:
          'https://wa.me/5493518578170?text=Hola%20LUNARIA%2C%20quisiera%20consultar%20horarios%20para%20Masaje%20de%20espalda.',
      },
    ],
  },
  {
    key: 'kinesiopilates',
    title: 'Kinesiopilates',
    services: [
      {
        id: 'kinesiopilates',
        title: 'Kinesiopilates',
        cardSubtitle: 'Individual · Sesiones 1 a 1',
        modalTitle: 'Kinesiopilates · Individual',
        frameKey: 'kinesiopilates',
        frameAlt: 'Sesión individual de Kinesiopilates en LUNARIA.',
        tag: 'Sesiones individuales 1 a 1 · Lic. Aguilar Marianella',
        summary:
          'Sesiones individuales enfocadas en tu objetivo o en tu patología, adaptadas a tu ficha médica, embarazo, post-cirugía o lesiones previas.',
        details: [
          'A cargo de Lic. Aguilar Marianella con planificación a medida',
          'Trabajo minucioso de respiración, estabilidad y control motor',
          'Ritmo respetuoso para volver a moverte con confianza',
        ],
        ctaLabel: 'Consultar Kinesiopilates',
        ctaHref:
          'https://wa.me/5493518578170?text=Hola%20LUNARIA%2C%20quiero%20consultar%20por%20Kinesiopilates%20individual.',
      },
    ],
  },
];
