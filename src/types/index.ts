export type Locale = 'pt' | 'en';

export interface LocalizedText {
  pt: string;
  en: string;
}

export type CatalogPillar = 'gastronomy' | 'mixology';

export type GastronomyCategory = 'entradas' | 'combinados' | 'autorais';
export type MixologyCategory = 'autorais' | 'classicos' | 'sem-alcool';
export type CatalogSubcategory = GastronomyCategory | MixologyCategory;

export type PrimaryFilter = 'all' | CatalogPillar;
export type SubFilter = 'all' | CatalogSubcategory;

export interface CatalogItem {
  id: string;
  pillar: CatalogPillar;
  category: CatalogSubcategory;
  featured: boolean;
  name: LocalizedText;
  shortTag?: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  /** Cross-linked pairing ID: dish -> drink or drink -> dish */
  pairedItemId?: string;
  pairingNote?: LocalizedText;
  /** Sensory profile tags for drinks (e.g., Cítrico, Defumado, Seco) */
  sensoryNotes?: LocalizedText[];
  /** Optional dietary or preparation attributes */
  attributes?: LocalizedText[];
}

export interface Founder {
  id: string;
  name: string;
  role: LocalizedText;
  pillar: CatalogPillar;
  pillarLabel: LocalizedText;
  bio: LocalizedText;
  quote: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
}

export interface ReservationSlot {
  id: string;
  label: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: LocalizedText;
  heroEyebrow: LocalizedText;
  heroSubtitle: LocalizedText;
  heroImage: string;
  heroImageAlt: LocalizedText;
  location: {
    shortLabel: LocalizedText;
    fullAddress: string;
    neighborhood: string;
    cityState: string;
    googleMapsUrl: string;
    wazeUrl: string;
  };
  hours: {
    display: LocalizedText;
    closedNote: LocalizedText;
    /** 0 = Sunday, 1 = Monday, ..., 6 = Saturday */
    openDays: number[];
    /** Days blocked in reservation date picker */
    closedDays: number[];
  };
  reservation: {
    /** Digits only in international E.164 format without '+' (e.g., 557991928390) */
    whatsappNumber: string;
    whatsappDisplay: string;
    slots: ReservationSlot[];
    minGuests: number;
    largeGroupThreshold: number;
  };
  social: {
    instagramHandle: string;
    instagramUrl: string;
    quickQuestionMessagePt: string;
  };
  about: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    description: LocalizedText;
  };
  founders: Founder[];
}

export interface ReservationFormValues {
  name: string;
  date: string;
  slot: string;
  guests: number;
  notes: string;
}
