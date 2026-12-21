export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  weightInfo: string;
  badge: string;
  stockBadge: string;
  image: string;
  features: string[];
}

export interface Recipe {
  id: string;
  name: string;
  type: string;
  emoji: string;
  description: string;
  prepTime: string;
  difficulty: string;
  ingredients: string[];
  instructions: string;
}

export interface FloraItem {
  id: string;
  name: string;
  latinName: string;
  icon: string;
  season: string;
  description: string;
  flavorNote?: string;
  healingBenefit?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface BusinessInfo {
  name: string;
  producerName: string;
  registryNo: string;
  sinceYear: number;
  phone: string;
  phoneFormatted: string;
  instagram: string;
  instagramUrl: string;
  location: string;
  region: string;
}
