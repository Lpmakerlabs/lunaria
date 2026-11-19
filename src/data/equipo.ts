/**
 * EQUIPO — DATOS EDITABLES DE EJEMPLO
 * ---------------------------------------------------------------------------
 * Editá los nombres reales, matrículas/formación y especialidades del staff de
 * Pilates, Kinesiología y Masajes.
 */

export interface TeamMember {
  id: string;
  name: string;
  monogram: string;
  role: string;
  area: 'Pilates Reformer & Stretching' | 'Rehabilitación Kinesiológica' | 'Masajes & Bienestar';
  bio: string;
  focus: string;
}

export const teamMeta = {
  heading: 'Equipo interdisciplinario',
  lead: 'Profesionales de Pilates, Kinesiología y Masajes acompañando cada proceso de movimiento y recuperación.',
  editableNote: 'Perfiles de ejemplo editables para completar con los nombres y matrículas del staff.',
};

export const teamMembers: TeamMember[] = [
  {
    id: 'staff-pilates',
    name: 'Equipo de Instructoras Pilates',
    monogram: 'PR',
    role: 'Instructora de Pilates Reformer & Stretching',
    area: 'Pilates Reformer & Stretching',
    bio: 'Guía de grupos reducidos y sesiones terapéuticas individuales con foco en respiración, control del centro y corrección postural cercana.',
    focus: 'Reformer grupal · Pilates Terapéutico',
  },
  {
    id: 'staff-kinesio',
    name: 'Área de Kinesiología LUNARIA',
    monogram: 'RK',
    role: 'Lic. en Kinesiología y Fisioterapia',
    area: 'Rehabilitación Kinesiológica',
    bio: 'Evaluación funcional, lectura de ficha médica e integración de ejercicios terapéuticos para recuperaciones seguras y prevención de lesiones.',
    focus: 'Rehabilitación · Readaptación al movimiento',
  },
  {
    id: 'staff-masajes',
    name: 'Área de Terapias Corporales',
    monogram: 'MB',
    role: 'Especialista en Masajes y Recuperación Muscular',
    area: 'Masajes & Bienestar',
    bio: 'Sesiones orientadas a liberar sobrecargas cervicales y lumbares, acompañar el entrenamiento semanal y restaurar el descanso físico.',
    focus: 'Masajes descontracturantes · Relajación',
  },
];
