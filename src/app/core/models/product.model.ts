export type ProductCategory = 
  | 'all' 
  | 'computers' 
  | 'laptops' 
  | 'printers' 
  | 'printing-machines' 
  | 'cctv' 
  | 'gadgets' 
  | 'accessories';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface LocalizedList {
  en: string[];
  hi: string[];
}

export interface Product {
  id: string;
  name: LocalizedText;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  discountBadge?: string;
  rating: number;
  reviewsCount: number;
  image: string;
  badge?: LocalizedText;
  inStock: boolean;
  description: LocalizedText;
  specs: LocalizedList;
  warranty: LocalizedText;
  featured?: boolean;
  isOffer?: boolean;
  brand?: string;
}
