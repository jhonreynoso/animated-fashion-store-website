import type { ProductId, Size } from '../data/products';
import { getProduct, isProductId, SIZES } from '../data/products';

export interface CartLine {
  productId: ProductId;
  size: Size | null;
  quantity: number;
}

/** Oldest first. The last line is the piece added most recently. */
export type Cart = readonly CartLine[];

export const MAX_QUANTITY = 9;

type LineKey = Pick<CartLine, 'productId' | 'size'>;

const isSameLine = (left: LineKey, right: LineKey) =>
  left.productId === right.productId && left.size === right.size;

const clampQuantity = (quantity: number) => Math.min(Math.max(quantity, 1), MAX_QUANTITY);

export function addToCart(cart: Cart, key: LineKey): Cart {
  const existing = cart.find((line) => isSameLine(line, key));
  const quantity = clampQuantity((existing?.quantity ?? 0) + 1);
  const others = cart.filter((line) => line !== existing);
  return [...others, { productId: key.productId, size: key.size, quantity }];
}

export function setQuantity(cart: Cart, key: LineKey, quantity: number): Cart {
  return cart.map((line) =>
    isSameLine(line, key) ? { ...line, quantity: clampQuantity(quantity) } : line,
  );
}

export function removeFromCart(cart: Cart, key: LineKey): Cart {
  return cart.filter((line) => !isSameLine(line, key));
}

export function countItems(cart: Cart): number {
  return cart.reduce((total, { quantity }) => total + quantity, 0);
}

export function getSubtotal(cart: Cart): number {
  return cart.reduce(
    (total, { productId, quantity }) => total + getProduct(productId).price * quantity,
    0,
  );
}

function isCartLine(value: unknown): value is CartLine {
  if (typeof value !== 'object' || value === null) return false;
  const { productId, size, quantity } = value as Record<string, unknown>;
  if (!isProductId(productId)) return false;
  const isKnownSize = SIZES.some((known) => known === size);
  return (
    (getProduct(productId).hasSizes ? isKnownSize : size === null) &&
    Number.isInteger(quantity) &&
    Number(quantity) >= 1 &&
    Number(quantity) <= MAX_QUANTITY
  );
}

/** Reads a saved cart. Anything that is no longer valid is dropped instead of breaking the page. */
export function parseCart(saved: string | null): Cart {
  if (!saved) return [];
  try {
    const value: unknown = JSON.parse(saved);
    return Array.isArray(value) ? value.filter(isCartLine) : [];
  } catch {
    return [];
  }
}
