/**
 * PACKS MENSUALES — VALORES EDITABLES + REGLAS REALES DEL ESTUDIO
 * ---------------------------------------------------------------------------
 * Editá los valores de referencia (`priceDisplay`) cuando actualices el arancel
 * mensual. Las reglas de vigencia (1 al 31), pago (1 al 10) y continuidad (hasta
 * el 25) reflejan la normativa vigente del estudio.
 */

export interface MonthlyPack {
  id: string;
  classesPerMonth: 4 | 8 | 12;
  title: string;
  frequency: string;
  priceDisplay: string;
  priceNote: string;
  featured?: boolean;
  includes: string[];
  ctaText: string;
  whatsappHref: string;
}

export const packRulesSummary = [
  'Vigencia mensual del 1 al 31 de cada mes.',
  'Abono del 1 al 10 en Efectivo o Transferencia (seña previa de reserva).',
  'Confirmación de continuidad en tu mismo día y horario hasta el 25 de cada mes.',
  'Modalidad libre autogestionada o turnos fijos mediante App Sigue Fit.',
];

export const monthlyPacks: MonthlyPack[] = [
  {
    id: 'pack-4',
    classesPerMonth: 4,
    title: 'Pack 4 clases',
    frequency: '1 vez por semana',
    priceDisplay: '$ 48.000',
    priceNote: 'Valor de ejemplo editable · Mes calendario (1 al 31)',
    includes: [
      '4 sesiones mensuales de Pilates Reformer grupal (cupos reducidos)',
      'Modalidad libre autogestionada o turno fijo semanal',
      'Recuperaciones por App Sigue Fit según condiciones del pack',
      'Acceso a campanita de cupos liberados en iOS y Android',
    ],
    ctaText: 'Consultar Pack 4',
    whatsappHref:
      'https://wa.me/5493518578170?text=Hola%20LUNARIA%2C%20quisiera%20consultar%20el%20valor%20actual%20y%20disponibilidad%20del%20Pack%20de%204%20clases.',
  },
  {
    id: 'pack-8',
    classesPerMonth: 8,
    title: 'Pack 8 clases',
    frequency: '2 veces por semana',
    priceDisplay: '$ 76.000',
    priceNote: 'Valor de ejemplo editable · Mes calendario (1 al 31)',
    featured: true,
    includes: [
      '8 sesiones mensuales de Pilates Reformer & Stretching',
      'Frecuencia ideal para construir fuerza, control y movilidad sostenida',
      'Turnos fijos con continuidad hasta el 25 o modalidad libre',
      'Recuperación cancelando con al menos 3 hs de anticipación en la app',
    ],
    ctaText: 'Consultar Pack 8',
    whatsappHref:
      'https://wa.me/5493518578170?text=Hola%20LUNARIA%2C%20quisiera%20consultar%20el%20valor%20actual%20y%20disponibilidad%20del%20Pack%20de%208%20clases.',
  },
  {
    id: 'pack-12',
    classesPerMonth: 12,
    title: 'Pack 12 clases',
    frequency: '3 veces por semana',
    priceDisplay: '$ 98.000',
    priceNote: 'Valor de ejemplo editable · Mes calendario (1 al 31)',
    includes: [
      '12 sesiones mensuales de Pilates Reformer & Stretching',
      'Práctica intensiva para progresión postural y amplitud articular',
      'Prioridad de continuidad mensual confirmando hasta el 25',
      'Gestión ágil de ausencias y recuperos desde App Sigue Fit',
    ],
    ctaText: 'Consultar Pack 12',
    whatsappHref:
      'https://wa.me/5493518578170?text=Hola%20LUNARIA%2C%20quisiera%20consultar%20el%20valor%20actual%20y%20disponibilidad%20del%20Pack%20de%2012%20clases.',
  },
];
