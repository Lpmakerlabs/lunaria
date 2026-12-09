export const studio = {
  brandName: 'LUNARIA',
  fullName: 'LUNARIA — Pilates y Bienestar',
  tagline: 'Pilates Reformer, Stretching, Kinesiología y Bienestar en Nueva Córdoba',
  description:
    'Estudio de Pilates Reformer con cupos reducidos, Kinesiopilates, Rehabilitación Kinesiológica y Dermatofuncional en Av. Poeta Lugones 340 · Piso 4, Nueva Córdoba.',
  siteUrl: 'https://lunariapilates.com.ar',
  locale: 'es_AR',
  lang: 'es-AR',
  address: {
    street: 'Av. Poeta Lugones 340 · Piso 4',
    neighborhood: 'Nueva Córdoba',
    city: 'Córdoba',
    province: 'Córdoba',
    country: 'AR',
    postalCode: 'X5000',
    display: 'Av. Poeta Lugones 340 · Piso 4, Nueva Córdoba',
    shortDisplay: 'Nueva Córdoba · Av. Poeta Lugones 340 · Piso 4',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Av.+Poeta+Lugones+340,+Nueva+C%C3%B3rdoba,+C%C3%B3rdoba,+Argentina',
    landmarks: [
      'Frente al Parque Sarmiento y al Faro del Bicentenario',
      'A metros de Bv. Arturo Illia y a pocas cuadras de Plaza España',
      'Zona cultural y de fácil acceso en Nueva Córdoba',
    ],
  },
  contact: {
    whatsappNumberRaw: '3518578170',
    whatsappDisplay: '351 857-8170',
    whatsappE164: '+5493518578170',
    whatsappUrl: 'https://wa.me/5493518578170',
    whatsappConsultUrl:
      'https://wa.me/5493518578170?text=Hola%20LUNARIA%2C%20quisiera%20consultar%20por%20turnos%20y%20packs%20de%20Pilates.',
    whatsappRule: 'Solo mensajes',
    whatsappChannelNote: 'Canal único para avisos y mensajes a Lunaria',
    instagramHandle: '@lunariapilates.be',
    instagramUrl: 'https://www.instagram.com/lunariapilates.be/',
  },
  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Objetivo', href: '#filosofia' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Horarios', href: '#horarios' },
    { label: 'Reseñas', href: '#resenas' },
    { label: 'Ubicación', href: '#ubicacion' },
  ],
} as const;

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}` || '/';
}
