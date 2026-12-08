export type TourismPackage = {
  id: string;
  titleEs: string;
  titleEn: string;
  priceFrom: number | null; // null = "a cotizar"
  currency: 'BOB' | 'USD';
  durationEs: string;
  durationEn: string;
  includesEs: string[];
  includesEn: string[];
  featured?: boolean;
};

export const TOURISM_PACKAGES: TourismPackage[] = [
  {
    id: 'foto-paseo-la-paz',
    titleEs: 'Foto Paseo La Paz',
    titleEn: 'La Paz Photo Walk',
    priceFrom: 550,
    currency: 'BOB',
    durationEs: '3 horas',
    durationEn: '3 hours',
    includesEs: [
      '40 fotos editadas',
      'Recorrido por teleférico y centro',
    ],
    includesEn: [
      '40 edited photos',
      'Route through cable car and downtown',
    ],
    featured: true,
  },
  {
    id: 'reel-viajero',
    titleEs: 'Reel de Viajero',
    titleEn: 'Traveler Reel',
    priceFrom: 900,
    currency: 'BOB',
    durationEs: 'Medio día',
    durationEn: 'Half day',
    includesEs: [
      '1 reel vertical',
      '20 fotos',
    ],
    includesEn: [
      '1 vertical reel',
      '20 photos',
    ],
  },
  {
    id: 'creator-day-sin-dron',
    titleEs: 'Influencer sin dron',
    titleEn: 'Creator Day',
    priceFrom: 1800,
    currency: 'BOB',
    durationEs: '1 día',
    durationEn: '1 day',
    includesEs: [
      '3 reels',
      '50 fotos',
      'Material en bruto',
    ],
    includesEn: [
      '3 reels',
      '50 photos',
      'Raw footage/material',
    ],
  },
  {
    id: 'creator-day-con-dron',
    titleEs: 'Influencer con dron',
    titleEn: 'Creator Day + Drone',
    priceFrom: 2500,
    currency: 'BOB',
    durationEs: '1 día',
    durationEn: '1 day',
    includesEs: [
      '3 reels, 50 fotos y material en bruto',
      'Tomas aéreas sujetas a autorización DGAC',
    ],
    includesEn: [
      '3 reels, 50 photos and raw footage/material',
      'Aerial shots subject to DGAC authorization',
    ],
  },
  {
    id: 'expedicion-titicaca-uyuni',
    titleEs: 'Expedición Titicaca o Uyuni',
    titleEn: 'Titicaca or Uyuni Expedition',
    priceFrom: null,
    currency: 'BOB',
    durationEs: 'Por definir',
    durationEn: 'To be defined',
    includesEs: [
      'Contenido audiovisual a medida',
      'Logística y rodaje según destino',
    ],
    includesEn: [
      'Custom audiovisual content',
      'Logistics and shoot based on destination',
    ],
  },
];

export function formatTourismPrice(pkg: TourismPackage, lang: 'es' | 'en'): string {
  if (pkg.priceFrom == null) {
    return lang === 'es' ? 'A cotizar' : 'Quote on request';
  }
  const amount = `Bs ${pkg.priceFrom.toLocaleString('es-BO')}`;
  return lang === 'es' ? `Desde ${amount}` : `From ${amount}`;
}
