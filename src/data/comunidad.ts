/**
 * COMUNIDAD Y PILATES + VINO — DATOS EDITABLES
 * ---------------------------------------------------------------------------
 * Inspirado en las historias destacadas y posteos reales de @lunariapilates.be:
 * Pilates + vino, aniversario del estudio, salidas de trekking y música del salón.
 */

export interface CommunityMoment {
  id: string;
  title: string;
  tag: string;
  description: string;
  highlight?: boolean;
}

export const communitySection = {
  heading: 'Comunidad LUNARIA & Pilates + Vino',
  lead: 'Lo que empezó como un sueño hoy es una comunidad que comparte movimiento, brindis después de clase y salidas al aire libre en Córdoba.',
  instagramCTA: 'Seguinos en @lunariapilates.be',
  quote: '“Casi no vengo, estaba muy cansada. Menos mal que me hice este ratito.”',
  moments: [
    {
      id: 'pilates-vino',
      title: 'Pilates + Vino',
      tag: 'Encuentros especiales en el estudio',
      description:
        'Ediciones especiales donde cerramos una clase de Reformer y Stretching compartiendo una copa bajo la luz verde salvia de nuestros espejos ondulados. Charlas, risas y bienestar sin rigidez.',
      highlight: true,
    },
    {
      id: 'trekking-cordoba',
      title: 'Salidas de Trekking',
      tag: 'Naturaleza y movimiento fuera de sala',
      description:
        'Caminatas grupales por las sierras y cascadas de Córdoba para trasladar la fuerza, la respiración y la compañía del estudio a la montaña.',
    },
    {
      id: 'aniversario-spotify',
      title: '1 Año de comunidad & Playlist',
      tag: 'Destacadas @lunariapilates.be',
      description:
        'Celebramos nuestro primer año creciendo junto a más de 1.200 personas en redes, acompañadas por la música curada de nuestras playlists de Spotify en cada turno.',
    },
  ] satisfies CommunityMoment[],
};
