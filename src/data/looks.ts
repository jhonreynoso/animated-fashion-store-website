import type { ProductId } from './products';

export interface Look {
  id: string;
  title: string;
  image: string;
  /** Describes the photo to people who cannot see it. */
  alt: string;
  pieces: readonly [ProductId, ProductId, ProductId];
}

export const LOOKS = [
  {
    id: 'city',
    title: 'Ciudad temprano',
    image: 'models/city',
    alt: 'Mujer de pelo corto y rizado con abrigo oliva abierto, cuello alto crema y pantalón negro ancho.',
    pieces: ['olive-coat', 'cream-knit', 'black-trousers'],
  },
  {
    id: 'dinner',
    title: 'Mesa para dos',
    image: 'models/dinner',
    alt: 'Mujer de pelo largo con vestido de satén esmeralda, blazer caramelo en los hombros y bolso pequeño.',
    pieces: ['caramel-blazer', 'emerald-dress', 'chocolate-bag'],
  },
  {
    id: 'sunday',
    title: 'Domingo lento',
    image: 'models/sunday',
    alt: 'Hombre con camisa de lino terracota, pantalón arena y un tote de piel trenzada en la mano.',
    pieces: ['terracotta-shirt', 'sand-trousers', 'woven-tote'],
  },
] as const satisfies readonly Look[];

export const FIRST_LOOK_INDEX = 1;

/** Position of the look that includes a product. The bag shows it next to the order. */
export function findLookIndex(productId: ProductId): number {
  return LOOKS.findIndex(({ pieces }) => (pieces as readonly ProductId[]).includes(productId));
}
