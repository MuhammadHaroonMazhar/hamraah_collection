export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: 'stitched' | 'unstitched' | 'new-arrivals' | 'sale';
  subcategory: string;
  sizes: string[];
  colors: string[];
  description: string;
  inStock: boolean;
  isNew?: boolean;
  isOnSale?: boolean;
  discount?: number;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  subcategories: string[];
}