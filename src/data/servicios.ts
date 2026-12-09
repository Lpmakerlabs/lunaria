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

export interface ServiceTabGroup {
  key: string;
  label: string;
  tag: string;
  title: string;
  summary?: string;
  items: ServiceSubcard[];
  ctaLabel: string;
  ctaHref: string;
}

export interface StudioService {
  id: string;
  title: string;
  cardSubtitle: string;
  modalTitle: string;
  frameKey: ServiceFrameKey;
  frameAlt: string;
  tag?: string;
  summary?: string;
  particularNote?: string;
  details?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  tabGroups?: ServiceTabGroup[];
}

export interface ServiceGroup {
  key: string;
  title: string;
  services: StudioService[];
}

export const serviceGroups: ServiceGroup[] = [
  {
    key: 'movimiento',
    title: 'Movimiento & Postura',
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
        title: 'TPA · Terapia Postural Activa',
        cardSubtitle: 'Control postural y alineación',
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
        cardSubtitle: 'Elongación y movilidad articular',
        modalTitle: 'Stretching',
        frameKey: 'stretching',
        frameAlt: 'Sesión de Stretching y movilidad articular en LUNARIA.',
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
    key: 'kinesiologia',
    title: 'Kinesiología & Dermatofuncional',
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
      {
        id: 'rehabilitacion-kinesiologica',
        title: 'Rehabilitación Kinesiológica',
        cardSubtitle: 'Atención particular · Sin obras sociales',
        modalTitle: 'Rehabilitación Kinesiológica',
        frameKey: 'rehabilitacion',
        frameAlt:
          'Profesional realizando tratamiento de rehabilitación kinesiológica y liberación miofascial en camilla.',
        tag: 'Tratamientos personalizados · Turno previo',
        summary:
          'Tratamientos personalizados para la recuperación de lesiones, mejorar la movilidad y prevenir recaídas, con acompañamiento profesional en cada etapa de tu recuperación.',
        particularNote: 'Atención de manera particular · No se trabaja con obras sociales.',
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
        id: 'dermatofuncional',
        title: 'Dermatofuncional',
        cardSubtitle: 'Masajes · Faciales · Corporales',
        modalTitle: 'Dermatofuncional',
        frameKey: 'masajes',
        frameAlt:
          'Terapia manual dermatofuncional, masajes y tratamientos faciales y corporales en sala tranquila.',
        tabGroups: [
          {
            key: 'masajes',
            label: 'Masajes descontracturantes',
            tag: 'Terapia manual en camilla',
            title: 'Masajes descontracturantes',
            summary:
              'Sesiones enfocadas en liberar contracturas, aliviar la sobrecarga muscular y mejorar tu bienestar.',
            items: [
              {
                title: 'Cuerpo completo',
                description:
                  'Descarga integral de cuello, espalda, brazos y miembros inferiores en una sesión continua.',
              },
              {
                title: 'Espalda',
                description:
                  'Abordaje localizado de zona cervical, dorsal y lumbar para liberar rigidez acumulada.',
              },
              {
                title: 'Ventosas',
                description:
                  'Descompresión miofascial con copas orientada a estimular la circulación local y soltar tensiones.',
              },
            ],
            ctaLabel: 'Reservar sesión',
            ctaHref:
              'https://wa.me/5493518578170?text=Hola%20LUNARIA%2C%20quisiera%20consultar%20horarios%20para%20Masajes%20descontracturantes.',
          },
          {
            key: 'faciales',
            label: 'Tratamientos faciales',
            tag: 'Protocolos faciales · Dermatofuncional',
            title: 'Tratamientos faciales',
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
            key: 'corporales',
            label: 'Tratamientos corporales',
            tag: 'Bienestar circulatorio y descarga corporal',
            title: 'Tratamientos corporales',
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
    ],
  },
];
