/**
 * GRILLA DE HORARIOS — HORARIOS DEL ESTUDIO LUNARIA
 * ---------------------------------------------------------------------------
 * Editá este archivo para agregar, quitar o ajustar franjas horarias por día
 * sin tocar el diseño ni los componentes Astro.
 */

export type ShiftPeriod = 'Mañana' | 'Tarde';

export interface ScheduleSlot {
  time: string;
  period: ShiftPeriod;
}

export interface DaySchedule {
  day: string;
  shortDay: string;
  slots: ScheduleSlot[];
}

export const scheduleNote = {
  badge: 'Lunes a Viernes · Mañana y Tarde',
  description:
    'Consultá los cupos disponibles minuto a minuto en la App Sigue Fit o escribinos por WhatsApp para reservar tu horario.',
};

const morningTimes = ['08:00', '09:00', '10:00', '11:00'] as const;
const afternoonTimes = ['15:00', '16:00', '17:00', '18:00', '19:00', '20:00'] as const;

const createStandardSlots = (): ScheduleSlot[] => [
  ...morningTimes.map((time): ScheduleSlot => ({ time, period: 'Mañana' })),
  ...afternoonTimes.map((time): ScheduleSlot => ({ time, period: 'Tarde' })),
];

const studioDays: Array<{ day: string; shortDay: string }> = [
  { day: 'Lunes', shortDay: 'Lu' },
  { day: 'Martes', shortDay: 'Mar' },
  { day: 'Miércoles', shortDay: 'Mié' },
  { day: 'Jueves', shortDay: 'Jue' },
  { day: 'Viernes', shortDay: 'Vie' },
];

export const weeklySchedule: DaySchedule[] = studioDays.map(({ day, shortDay }) => ({
  day,
  shortDay,
  slots: createStandardSlots(),
}));
