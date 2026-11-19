export interface StudioRule {
  id: string;
  title: string;
  category: 'cursado' | 'pagos' | 'recuperacion';
  body: string;
  highlight?: string;
}

export interface SigueFitFlow {
  id: 'cancelar' | 'recuperar' | 'notificaciones';
  tabLabel: string;
  title: string;
  subtitle: string;
  steps: string[];
  criticalNote?: string;
}

export const studioRules: StudioRule[] = [
  {
    id: 'clases',
    title: 'Clases y puntualidad',
    category: 'cursado',
    body: 'Se trabaja con cupos reducidos, comenzando puntual y con tolerancia máxima de 5 minutos con aviso previo. Caso contrario, la clase no podrá ser tomada una vez comenzada.',
    highlight: 'Tolerancia máx. 5’ con aviso previo',
  },
  {
    id: 'ingreso',
    title: 'Ingreso y primera clase',
    category: 'cursado',
    body: 'Llegá 5 minutos antes de tu primera clase para completar la ficha médica e informar cualquier condición física o médica (embarazo, cirugía, lesión).',
    highlight: 'Ficha médica obligatoria al iniciar',
  },
  {
    id: 'vestimenta',
    title: 'Vestimenta y espacio',
    category: 'cursado',
    body: 'Ropa cómoda, pelo atado, sin zapatillas o sin medias. En lo posible sin talco, ni collares o pulseras que puedan engancharse en los equipos. Contamos con un espacio para cuando necesites cambiarte.',
    highlight: 'Sin zapatillas o sin medias · Vestuario disponible',
  },
  {
    id: 'medios-pago',
    title: 'Medios de pago y turnos',
    category: 'pagos',
    body: 'Efectivo o Transferencia. Se abona una seña previa y luego el restante antes de la siguiente clase. Los turnos se gestionan por App Sigue Fit con modalidad libre (autogestionado) o turnos fijos.',
    highlight: 'Efectivo / Transferencia + seña previa',
  },
  {
    id: 'abono-continuidad',
    title: 'Abono del pack y continuidad',
    category: 'pagos',
    body: 'El pack mensual abarca del 1 al 31 del mes y se abona del 1 al 10. Una vez iniciado el mes no se realizan reintegros y, de no pagar a término, se libera automáticamente el cupo. Tenés tiempo hasta el 25 de cada mes para confirmar la continuidad en el mismo día y horario; si confirmás y cancelás entre el 1 y el 10, se deberá abonar la seña de reserva.',
    highlight: 'Abono del 1 al 10 · Continuidad hasta el 25',
  },
  {
    id: 'recuperacion-feriados',
    title: 'Recuperación de clases y feriados',
    category: 'recuperacion',
    body: 'Cancelando por la app con al menos 3 hs de anticipación, la clase podrá recuperarse sujeto a disponibilidad (cantidad de cambios según pack). Pasado ese plazo no podrá recuperarse, pero deberá cancelarse igual para liberar el cupo hasta 10 min antes. En feriados nacionales el estudio permanece cerrado y las clases no se recuperan; en días no laborables se avisará con tiempo y sí se podrá recuperar.',
    highlight: 'Recupero >= 3 hs antes · Liberar cupo hasta 10 min antes',
  },
];

export const sigueFitGuide = {
  title: 'Guía App Sigue Fit',
  platforms: 'Disponible para iOS y Android',
  intro:
    'Todo el manejo de tus asistencias, recuperos y alertas de cupo se realiza de forma directa desde la aplicación.',
  flows: [
    {
      id: 'cancelar',
      tabLabel: 'Cancelar inasistencia',
      title: 'Instrucciones para cancelar',
      subtitle: 'Inasistencia · Avisá siempre desde la app',
      steps: [
        'Ir al horario en el que vas a estar ausente.',
        'Poner cancelar (ignorar el cartel de cambio que muestra la app).',
      ],
      criticalNote:
        'Importante: cancelando con >= 3 hs de anticipación recuperás la clase según disponibilidad; con menos de 3 hs y hasta 10 min antes no se recupera, pero liberás el cupo para otra alumna.',
    },
    {
      id: 'recuperar',
      tabLabel: 'Recuperar clase',
      title: 'Instrucciones para recuperar',
      subtitle: 'Recuperación · Asigná tu turno pendiente',
      steps: [
        'Ingresar a la solapa "Agendar / Cambiar".',
        'Seleccionar "Asignar turno pendiente".',
        'Elegir el horario libre que mejor se adapte a tu semana.',
      ],
      criticalNote:
        'Los cambios disponibles dependen de cada pack mensual y están sujetos a los cupos libres en sala.',
    },
    {
      id: 'notificaciones',
      tabLabel: 'Campanita de cupos',
      title: 'Activá las notificaciones de cupo libre',
      subtitle: 'Recibí un aviso instantáneo cuando se libere una cama',
      steps: [
        'Abrí el Menú en el borde superior izquierdo de Sigue Fit.',
        'Entrá en "Horarios" y elegí el horario que te interesa.',
        'Seleccioná la campanita para activar la alerta cuando se libere un cupo.',
      ],
      criticalNote:
        'Ante cualquier consulta administrativa o aviso excepcional, escribinos al canal único de WhatsApp: 351 857-8170 (solo mensajes).',
    },
  ] satisfies SigueFitFlow[],
};
