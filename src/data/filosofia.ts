import { withBase } from './studio';

export interface VideoPillar {
  title: string;
  principle?: string;
  description: string;
}

export const whyLunaria = {
  heading: '¿Por qué elegir LUNARIA?',
  paragraphs: [
    'Nuestro objetivo es brindar un espacio de movimiento y bienestar que promueva la salud, la calidad de vida y el cuidado integral de las personas, a través de actividades y propuestas personalizadas, acompañadas por profesionales capacitados.',
    'Buscamos que cada persona encuentre en Lunaria un lugar donde conectar con su cuerpo, desarrollar sus capacidades, mejorar su bienestar y sentirse acompañada en cada etapa de su vida.',
  ],
  imageAlt:
    'Alumnas de LUNARIA en práctica de control, respiración y postura sobre camas Reformer frente a los espejos orgánicos retroiluminados del estudio.',
  ctaLabel: 'Contacto',
};

export const videoSection = {
  heading: 'Viví una clase en LUNARIA',
  lead: 'Movimiento consciente en grupos reducidos, luz natural y acompañamiento cercano en cada repetición.',
  videoSrc: withBase('/media/hero-video.mp4'),
  posterSrc: withBase('/media/hero-poster.webp'),
  videoLabel:
    'Video vertical de una clase real de Pilates Reformer en LUNARIA, mostrando el salón con espejos orgánicos LED y trabajo guiado.',
  pillars: [
    {
      title: 'Control',
      principle: 'Concentración · Precisión',
      description:
        'No se trata de hacer más fuerza ni más cantidad, sino de aprender a activar músculos que quizás nunca habías usado conscientemente.',
    },
    {
      title: 'Respiración',
      principle: 'Centro · Fluidez',
      description:
        'Moverte, respirar y conectar con tu cuerpo en cada transición. Un momento de pausa activa puede cambiarte el resto del día.',
    },
    {
      title: 'Movimiento',
      description:
        'Cuanto mayor es tu amplitud de movimiento, más posibilidades tenés de desarrollar fuerza real, postura y bienestar cotidiano.',
    },
  ] satisfies VideoPillar[],
};
