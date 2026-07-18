export type ProductSize = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface Product {
  id: string;
  name: string;
  category: 'Jaquetas' | 'Moletons' | 'Calças' | 'Camisetas' | 'Acessórios';
  price: number;
  originalPrice?: number;
  code: string;
  season: string;
  colors: { name: string; hex: string }[];
  images: string[];
  badge?: 'NEW DROP' | 'BEST SELLER' | 'LOW STOCK' | 'LIMITED';
  sizes: ProductSize[];
  description: string;
  specs: {
    material: string;
    weight: string;
    temperatureRange: string;
    fit: string;
  };
  isNew?: boolean;
  isBestSeller?: boolean;
  isLowStock?: boolean;
  inStockCount?: number;
}

export interface Category {
  id: string;
  name: string;
  itemCount: number;
  image: string;
  bgVariant: 'slate' | 'ice' | 'dark' | 'deepblue';
}

export interface CartItem {
  product: Product;
  selectedSize: ProductSize;
  selectedColor: string;
  quantity: number;
}

export type TabHighlight = 'NEW DROP' | 'BEST SELLERS' | 'LIMITED EDITION';
