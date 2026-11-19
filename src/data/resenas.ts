export interface ReviewItem {
  id: string;
  author: string;
  initials: string;
  rating: number;
  dateLabel: string;
  text: string;
}

export const reviewsMeta = {
  heading: 'Lo que dicen quienes entrenan en LUNARIA',
  ratingDisplay: '4.9',
  totalReviews: 39,
  googleUrl: 'https://share.google/izjHkMf9TChGgvOvC',
};

export const googleReviews: ReviewItem[] = [
  {
    id: 'ana-liz-yorio',
    author: 'Ana Liz Yorio',
    initials: 'AY',
    rating: 5,
    dateLabel: 'Hace 3 meses',
    text: 'Hermoso lugar !!! Asistí dos clases en mi estadía en Córdoba y me encantó. Muy profesionales las profesoras, cuidando, corrigiendo y prestando atención todo el tiempo. Sin dudarlo volvería en mi próximo viaje ❤️',
  },
  {
    id: 'valentina-pedernera',
    author: 'Valentina Pedernera',
    initials: 'VP',
    rating: 5,
    dateLabel: 'Hace 6 meses',
    text: 'Excelente estudio de pilates en Nueva Córdoba!! Clases variadas y siempre bien planificadas, las profes están siempre atentas, corrigen, cuidan, acompañan. El espacio es super agradable y se siente el bienestar en el aire. Muyyy recomendable!',
  },
  {
    id: 'mili-casasco',
    author: 'Mili Casasco',
    initials: 'MC',
    rating: 5,
    dateLabel: 'Hace 3 meses',
    text: 'Tengo muchos problemas de ansiedad y disociación, pero desde que empece a ir a Lunaria, mi estilo de vida mejoro un montón. Las chicas son re dulces y atentas a todo, el lugar es hermoso, la atención es un diez. Lo super recomiendo ♡',
  },
  {
    id: 'delfina-mellano',
    author: 'Delfina Mellano',
    initials: 'DM',
    rating: 5,
    dateLabel: 'Hace 6 meses',
    text: 'Excelente lugar, atendido por profesionales altamente capacitados. Las clases grupales son muy personalizadas y cuidadas, y los masajes, simplemente espectaculares. Un espacio ideal para relajarse, entrenar y sentirse bien atendido ♥️✨',
  },
  {
    id: 'zoe-alfieri',
    author: 'Zoe Martina Alfieri Bisca',
    initials: 'ZA',
    rating: 5,
    dateLabel: 'Hace 6 meses',
    text: 'excelente lugar!! Las profes son unas genias, siempre están a disposición, te ayudan a mejorar y cuando no te salen los ejercicios siempre tienen una alternativa!! super recomiendo 🙌🏽',
  },
  {
    id: 'vale-zalazar',
    author: 'Vale Zalazar',
    initials: 'VZ',
    rating: 5,
    dateLabel: 'Hace 9 meses',
    text: 'Tuve la suerte de tener clases con Cata, Mari y Delfi, súper recomendable, se nota lo dedicadas que son 💚 recomiendo con los ojos cerrados LUNARIA PILATES Y BIENESTAR ✨✨✨',
  },
  {
    id: 'mia-eusebio',
    author: 'Mia Eusebio',
    initials: 'ME',
    rating: 5,
    dateLabel: 'Hace 6 meses',
    text: 'Desde que conocí este lugar me obsesioné! 🫢 Voy hace ya un tiempo a pilates… el ambiente y todo el grupo de profesionales son un 1000/10 ❤️ Y ni hablar del nuevo servicio de masajes. Un lugar completísimo.',
  },
];
