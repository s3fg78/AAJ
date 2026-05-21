export interface CustomizationOptions {
  milk?: 'full' | 'low' | 'oat' | 'almond' | 'none';
  sweetness?: 'none' | 'low' | 'medium' | 'high';
  temperature?: 'hot' | 'iced';
}

export type Category = 'coffee' | 'sweets';

export interface MenuItem {
  id: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  price: number;
  category: Category;
  image: string;
  badgeAr?: string;
  badgeEn?: string;
  isPopular?: boolean;
  isNew?: boolean;
}

export interface CartItem {
  id: string; // unique cart item id (combines base id and custom selections)
  menuItem: MenuItem;
  quantity: number;
  customization: CustomizationOptions;
}
