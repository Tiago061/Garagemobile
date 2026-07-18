import { Product, Category } from '../types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    name: 'Arctic Silver Puffer Jacket',
    category: 'Jaquetas',
    price: 1890,
    originalPrice: 2190,
    code: 'ARC-7813-SLV',
    season: 'W26 // SUBZERO',
    colors: [
      { name: 'Silver Frost', hex: '#B9D2E1' },
      { name: 'Polar Black', hex: '#172A35' },
    ],
    images: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=900', // Puffer coat urban model
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=900',
    ],
    badge: 'NEW DROP',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Jaqueta puffer oversized com isolamento térmico avançado de plumas 800-fill e revestimento prateado impermeável de grau militar.',
    specs: {
      material: '100% Nylon Ripstop 40D Hydro-Shield',
      weight: '980g',
      temperatureRange: '-15°C a 5°C',
      fit: 'Oversized Boxy Fit',
    },
    isNew: true,
    isBestSeller: true,
    inStockCount: 4,
  },
  {
    id: 'prod-02',
    name: 'Glacier Blue Oversized Coat',
    category: 'Jaquetas',
    price: 2450,
    code: 'GLC-2026-BLU',
    season: 'W26 // SUBZERO',
    colors: [
      { name: 'Glacier Blue', hex: '#58788B' },
      { name: 'Ice White', hex: '#F2F7F9' },
    ],
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=900', // Fashion coat editorial
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=900',
    ],
    badge: 'LIMITED',
    sizes: ['M', 'L', 'XL'],
    description: 'Sobretudo longo com corte reto geométrico, gola ampla contra vento tempestuoso e interior forrado em lã térmica polar.',
    specs: {
      material: 'Lã Alpaca Heavyweight 650GSM',
      weight: '1420g',
      temperatureRange: '-20°C a 0°C',
      fit: 'Relaxed Tailored',
    },
    isNew: true,
    isLowStock: true,
    inStockCount: 2,
  },
  {
    id: 'prod-03',
    name: 'Polar Black Tech Jacket',
    category: 'Jaquetas',
    price: 1680,
    code: 'PLR-099-BLK',
    season: 'W26 // SUBZERO',
    colors: [
      { name: 'Pitch Black', hex: '#17242C' },
      { name: 'Deep Navy', hex: '#294F66' },
    ],
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=900', // Tech leather / heavy streetwear jacket
      'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&q=80&w=900',
    ],
    badge: 'BEST SELLER',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Jaqueta técnica utilitária com múltiplos bolsos modulares selados a laser e zíperes YKK selados contra neve e tempestade.',
    specs: {
      material: 'Gore-Tex 3-Layer Pro Membrane',
      weight: '750g',
      temperatureRange: '-10°C a 10°C',
      fit: 'Ergonomic Utility',
    },
    isBestSeller: true,
    inStockCount: 12,
  },
  {
    id: 'prod-04',
    name: 'Frozen White Utility Pants',
    category: 'Calças',
    price: 990,
    code: 'FRZ-332-WHT',
    season: 'W26 // SUBZERO',
    colors: [
      { name: 'Frost White', hex: '#F2F7F9' },
      { name: 'Ash Grey', hex: '#829EAE' },
    ],
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=900', // White streetwear pants model
      'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&q=80&w=900',
    ],
    badge: 'NEW DROP',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Calça utilitária de alta gramatura com ajustadores de barra elásticos, fivelas táticas e tratamento repelente de água DWR.',
    specs: {
      material: 'Algodão Técnico Canvas 450GSM',
      weight: '620g',
      temperatureRange: '-5°C a 15°C',
      fit: 'Straight Cargo Loose',
    },
    isNew: true,
    inStockCount: 7,
  },
  {
    id: 'prod-05',
    name: 'Midnight Thermal Hoodie',
    category: 'Moletons',
    price: 850,
    code: 'MDN-881-HD',
    season: 'W26 // SUBZERO',
    colors: [
      { name: 'Midnight Charcoal', hex: '#172A35' },
      { name: 'Cold Grey', hex: '#829EAE' },
    ],
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=900', // Heavy hoodie model
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&q=80&w=900',
    ],
    badge: 'BEST SELLER',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Moletom pesado de 600GSM com capuz duplo estruturado, estampas refletivas em silk emborrachado nas costas e bolsos escondidos.',
    specs: {
      material: '100% Algodão Pesado French Terry',
      weight: '890g',
      temperatureRange: '0°C a 18°C',
      fit: 'Extreme Oversized Boxy',
    },
    isBestSeller: true,
    inStockCount: 15,
  },
  {
    id: 'prod-06',
    name: 'Ice Blue Cargo Pants',
    category: 'Calças',
    price: 1150,
    code: 'ICE-554-CRG',
    season: 'W26 // SUBZERO',
    colors: [
      { name: 'Ice Slate', hex: '#58788B' },
      { name: 'Dark Slate', hex: '#172A35' },
    ],
    images: [
      'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&q=80&w=900', // Streetwear cargo model
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=900',
    ],
    badge: 'NEW DROP',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Calça cargo com 8 compartimentos modulares, tiras táticas de compressão e costura tripla reforçada para ambiente urbano extremo.',
    specs: {
      material: 'Cordura Ripstop 300D',
      weight: '710g',
      temperatureRange: '-5°C a 12°C',
      fit: 'Relaxed Tapered',
    },
    isNew: true,
    inStockCount: 5,
  },
  {
    id: 'prod-07',
    name: 'Subzero Tactical Vest',
    category: 'Jaquetas',
    price: 1390,
    code: 'SUB-990-VST',
    season: 'W26 // SUBZERO',
    colors: [
      { name: 'Fjord Blue', hex: '#294F66' },
      { name: 'Monolith Grey', hex: '#829EAE' },
    ],
    images: [
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&q=80&w=900',
    ],
    badge: 'LIMITED',
    sizes: ['M', 'L', 'XL'],
    description: 'Colete tático de sobreposição com placas de polímero térmico e mosquetões foscos acoplados.',
    specs: {
      material: 'Ballistic Nylon + Synthetic Thermal Layer',
      weight: '540g',
      temperatureRange: '-5°C a 10°C',
      fit: 'Cropped Modular Fit',
    },
    isLowStock: true,
    inStockCount: 3,
  },
  {
    id: 'prod-08',
    name: 'Frostbite Oversized Beanie',
    category: 'Acessórios',
    price: 380,
    code: 'FRS-102-BN',
    season: 'W26 // SUBZERO',
    colors: [
      { name: 'Glacier Ice', hex: '#B9D2E1' },
      { name: 'Charcoal', hex: '#17242C' },
    ],
    images: [
      'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&q=80&w=900',
    ],
    badge: 'BEST SELLER',
    sizes: ['M', 'L'],
    description: 'Gorro de tricot pesado canelado com tag metálica cortada a laser da coleção ARCTIC.',
    specs: {
      material: '100% Lã Merino Australiana',
      weight: '140g',
      temperatureRange: '-25°C a 5°C',
      fit: 'One Size Deep Crown',
    },
    isBestSeller: true,
    inStockCount: 20,
  }
];

export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'cat-01',
    name: 'JAQUETAS',
    itemCount: 24,
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800',
    bgVariant: 'slate',
  },
  {
    id: 'cat-02',
    name: 'MOLETONS',
    itemCount: 18,
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=800',
    bgVariant: 'dark',
  },
  {
    id: 'cat-03',
    name: 'CALÇAS',
    itemCount: 16,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800',
    bgVariant: 'ice',
  },
  {
    id: 'cat-04',
    name: 'CAMISETAS',
    itemCount: 30,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800',
    bgVariant: 'deepblue',
  },
  {
    id: 'cat-05',
    name: 'ACESSÓRIOS',
    itemCount: 12,
    image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&q=80&w=800',
    bgVariant: 'slate',
  },
];

export const MOCK_META = {
  brandName: 'ARCTIC SUPPLY',
  tagline: 'BUILT FOR THE COLD',
  subtagline: 'Made for the city. Ready for extreme weather.',
  coordinates: '78°13\'N 15°38\'E',
  dropCode: 'DROP 01 // SUBZERO',
  season: 'WINTER 2026',
  editorialText: 'Designed for cold nights and concrete landscapes.',
  conceptSlogans: [
    'WHEN THE COLD HITS, EVERYTHING ELSE GOES QUIET.',
    'YOU DON’T FEEL COLD. YOU FEEL LESS.'
  ]
};
