import type { ProductId } from '../data/products';
import { getProduct, isProductId } from '../data/products';

export type ViewName = 'looks' | 'rail' | 'bag';

export interface Route {
  view: ViewName;
  /** Piece taken off the rail. */
  productId: ProductId | null;
}

export const HOME: Route = { view: 'looks', productId: null };

const PIECE_PREFIX = '#piece-';

export const getPieceHref = (id: string) => `${PIECE_PREFIX}${id}`;

/** Returns null for addresses that are not a view, such as the "skip to content" link. */
export function parseRoute(hash: string): Route | null {
  if (hash === '' || hash === '#' || hash === '#looks') return HOME;
  if (hash === '#rail') return { view: 'rail', productId: null };
  if (hash === '#bag') return { view: 'bag', productId: null };
  const id = hash.startsWith(PIECE_PREFIX) ? hash.slice(PIECE_PREFIX.length) : null;
  if (isProductId(id) && getProduct(id).hasSizes) return { view: 'rail', productId: id };
  return null;
}
