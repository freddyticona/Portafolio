export type TourismPackage = {
  id: string;
  titleEs: string;
  titleEn: string;
  priceFromBob: number | null;
  priceFromUsd: number | null;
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
    priceFromBob: 450,
    priceFromUsd: 38,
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
    priceFromBob: 750,
    priceFromUsd: 62,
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
    priceFromBob: 1500,
    priceFromUsd: 125,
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
    priceFromBob: 2100,
    priceFromUsd: 175,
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
    priceFromBob: null,
    priceFromUsd: null,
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

export function formatTourismPriceLines(pkg: TourismPackage, lang: 'es' | 'en'): { primary: string; secondary: string; note: string; isQuote: boolean } {
  if (pkg.priceFromBob == null || pkg.priceFromUsd == null) {
    return {
      isQuote: true,
      primary: lang === 'es' ? 'A cotizar' : 'Quote on request',
      secondary: '',
      note: lang === 'es' ? 'Precio en dólares referencial; se confirma al reservar.' : 'USD price is approximate; confirmed at booking.',
    };
  }
  if (lang === 'es') {
    return {
      isQuote: false,
      primary: `Desde Bs ${pkg.priceFromBob.toLocaleString('es-BO')}`,
      secondary: `US$ ${pkg.priceFromUsd.toLocaleString('en-US')}`,
      note: 'Precio en dólares referencial; se confirma al reservar.',
    };
  }
  return {
    isQuote: false,
    primary: `From US$ ${pkg.priceFromUsd.toLocaleString('en-US')}`,
    secondary: `Bs ${pkg.priceFromBob.toLocaleString('es-BO')}`,
    note: 'USD price is approximate; confirmed at booking.',
  };
}
