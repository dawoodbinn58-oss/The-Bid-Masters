export type ListingCategory = 'buy' | 'rent';

export type PropertyType =
  | 'Luxury Villa'
  | 'Modern House'
  | 'Penthouse & Apartment'
  | 'Commercial Plaza'
  | 'Residential Plot';

export interface Property {
  id: string;
  title: string;
  category: ListingCategory;
  type: PropertyType;
  location: string;
  city: string;
  priceLabel?: string;
  priceNumericPkr?: number; // in PKR millions for filtering/sorting
  area: string;
  bedrooms?: number;
  bathrooms?: number;
  parking?: number;
  image: string;
  badge?: string;
  featured?: boolean;
  overseasFriendly?: boolean;
  description: string;
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  image: string;
  iconName:
    | 'Building2'
    | 'Home'
    | 'KeyRound'
    | 'TrendingUp'
    | 'Globe2'
    | 'ShieldCheck';
  link: string;
  details: string;
}

export interface InvestmentOpportunity {
  id: string;
  title: string;
  location: string;
  sector: 'Commercial' | 'Mixed-Use High-Rise' | 'Prime Residential' | 'CBD Corridor';
  minimumTicket: string;
  expectedAnnualYield: string;
  capitalAppreciation: string;
  horizon: string;
  image: string;
  ldaApproved: boolean;
  summary: string;
  features: string[];
}
