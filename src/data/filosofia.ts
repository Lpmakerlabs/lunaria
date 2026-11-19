import { withBase } from './studio';

export interface VideoPillar {
  title: string;
  principle: string;
  description: string;
}

export interface WhyLunariaItem {
  id: string;
  icon: 'stretching' | 'control' | 'moment';
  title: string;
  description: string;
}

export const whyLunaria = {
  heading: '¿Por qué elegir LUNARIA?',
  intro:
    'En LUNARIA, nuestra misión es acompañarte para que te muevas mejor, te sientas más fuerte y disfrutes el proceso en cada sesión.',
  imageAlt:
    'Alumnas de LUNARIA en práctica de control, respiración y postura sobre camas Reformer frente a los espejos orgánicos retroiluminados del estudio.',
  ctaLabel: 'Contacto',
  reasons: [
    {
      id: 'pilates-stretching',
      icon: 'stretching',
      title: 'PILATES & STRETCHING',
      description:
        'Combinamos Pilates y Stretching porque se complementan: el Pilates enseña a moverte con consciencia y control, mientras que el stretching amplía tu flexibilidad y rango de movilidad.',
    },
    {
      id: 'calidad-control',
      icon: 'control',
      title: 'CALIDAD Y CONTROL',
      description:
        'No se trata de cantidad ni de hacer más fuerza, sino de tiempo, paciencia y concentración para aprender a activar músculos que quizás nunca habías usado conscientemente.',
    },
    {
      id: 'momento-para-vos',
      icon: 'moment',
      title: 'UN MOMENTO PARA VOS',
      description:
        'Moverte, respirar y conectar con tu cuerpo en cupos reducidos con acompañamiento cercano. Regalarte este ratito puede cambiarte el resto del día.',
    },
  ] satisfies WhyLunariaItem[],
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
      title: 'Movilidad',
      principle: 'Pilates & Stretching',
      description:
        'Cuanto mayor es tu amplitud de movimiento, más posibilidades tenés de desarrollar fuerza real, postura y bienestar cotidiano.',
    },
  ] satisfies VideoPillar[],
};

export const wallPrinciples = [
  'Concentración',
  'Control',
  'Centro',
  'Precisión',
  'Respiración',
  'Fluidez',
];
