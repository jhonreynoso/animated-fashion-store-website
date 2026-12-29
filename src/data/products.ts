export const SIZES = ['XS', 'S', 'M', 'L', 'XL'] as const;

export type Size = (typeof SIZES)[number];

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  color: { name: string; hex: string };
  material: string;
  description: string;
  /** Path inside `src/assets/images`, without extension. */
  image: string;
  /** Height next to the longest garment, which is 1. Keeps real proportions on the rail. */
  relativeHeight: number;
  /** Garments come in sizes and hang from the rail. Handbags do neither. */
  hasSizes: boolean;
}

export const PRODUCTS = [
  {
    id: 'olive-coat',
    name: 'Abrigo Bruma',
    category: 'Abrigos',
    price: 8900,
    color: { name: 'Oliva', hex: '#4a4a27' },
    material: 'Lana',
    description:
      'Cruzado, largo hasta media pierna y con cinturón para llevarlo abierto o anudado.',
    image: 'pieces/olive-coat',
    relativeHeight: 0.99,
    hasSizes: true,
  },
  {
    id: 'cream-knit',
    name: 'Cuello Sal',
    category: 'Punto',
    price: 3200,
    color: { name: 'Crema', hex: '#e3d6bd' },
    material: 'Lana acanalada',
    description:
      'Cuello alto y canalé marcado, con caída suelta para usarlo por dentro o por fuera.',
    image: 'pieces/cream-knit',
    relativeHeight: 0.76,
    hasSizes: true,
  },
  {
    id: 'black-trousers',
    name: 'Pantalón Tinta',
    category: 'Pantalones',
    price: 3900,
    color: { name: 'Negro', hex: '#232323' },
    material: 'Lana fría',
    description: 'Tiro alto, pinzas al frente y pierna ancha que cae recta hasta el zapato.',
    image: 'pieces/black-trousers',
    relativeHeight: 0.98,
    hasSizes: true,
  },
  {
    id: 'terracotta-shirt',
    name: 'Camisa Barro',
    category: 'Camisas',
    price: 2800,
    color: { name: 'Terracota', hex: '#a9492c' },
    material: 'Lino',
    description: 'Lino lavado que ya nace suave. Botones claros y largo pensado para no meterla.',
    image: 'pieces/terracotta-shirt',
    relativeHeight: 0.74,
    hasSizes: true,
  },
  {
    id: 'emerald-dress',
    name: 'Vestido Esmeralda',
    category: 'Vestidos',
    price: 5400,
    color: { name: 'Esmeralda', hex: '#0d4a36' },
    material: 'Satén',
    description: 'Tirantes finos, escote drapeado y una caída que se mueve con cada paso.',
    image: 'pieces/emerald-dress',
    relativeHeight: 1,
    hasSizes: true,
  },
  {
    id: 'caramel-blazer',
    name: 'Blazer Caramelo',
    category: 'Sastrería',
    price: 6500,
    color: { name: 'Caramelo', hex: '#88552c' },
    material: 'Lana',
    description: 'Entallado, de tres botones. Funciona puesto o solo apoyado en los hombros.',
    image: 'pieces/caramel-blazer',
    relativeHeight: 0.76,
    hasSizes: true,
  },
  {
    id: 'sand-trousers',
    name: 'Pantalón Arena',
    category: 'Pantalones',
    price: 3600,
    color: { name: 'Arena', hex: '#b7a285' },
    material: 'Lino',
    description: 'Doble pinza y pierna amplia, en un lino con cuerpo que aguanta el día.',
    image: 'pieces/sand-trousers',
    relativeHeight: 0.99,
    hasSizes: true,
  },
  {
    id: 'chocolate-bag',
    name: 'Bolso Nuez',
    category: 'Bolsos',
    price: 4800,
    color: { name: 'Chocolate', hex: '#3a241c' },
    material: 'Piel',
    description: 'Pequeño, estructurado y con cierre dorado.',
    image: 'pieces/chocolate-bag',
    relativeHeight: 0.42,
    hasSizes: false,
  },
  {
    id: 'woven-tote',
    name: 'Tote Trenza',
    category: 'Bolsos',
    price: 5200,
    color: { name: 'Cuero', hex: '#a9622f' },
    material: 'Piel trenzada',
    description: 'Trenzado a mano y con espacio para todo el domingo.',
    image: 'pieces/woven-tote',
    relativeHeight: 0.52,
    hasSizes: false,
  },
] as const satisfies readonly Product[];

export type ProductId = (typeof PRODUCTS)[number]['id'];

export function isProductId(value: unknown): value is ProductId {
  return PRODUCTS.some(({ id }) => id === value);
}

export function getProduct(id: ProductId): Product & { id: ProductId } {
  const product = PRODUCTS.find((candidate) => candidate.id === id);
  if (!product) throw new Error(`Unknown product: ${id}`);
  return product;
}

export const RAIL_PRODUCTS = PRODUCTS.filter(({ hasSizes }) => hasSizes);
