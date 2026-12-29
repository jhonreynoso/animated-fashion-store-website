import { describe, expect, test } from 'vitest';

import type { Cart } from './cart';
import {
  addToCart,
  countItems,
  getSubtotal,
  MAX_QUANTITY,
  parseCart,
  removeFromCart,
  setQuantity,
} from './cart';

const dress = { productId: 'emerald-dress', size: 'M' } as const;
const bag = { productId: 'chocolate-bag', size: null } as const;

const fill = (...keys: (typeof dress | typeof bag)[]) => keys.reduce<Cart>(addToCart, []);

describe('adding', () => {
  test('the same piece and size share a line, which becomes the most recent', () => {
    expect(fill(dress, bag, dress)).toEqual([
      { ...bag, quantity: 1 },
      { ...dress, quantity: 2 },
    ]);
  });

  test('another size is another line', () => {
    expect(addToCart(fill(dress), { ...dress, size: 'S' })).toHaveLength(2);
  });

  test('stops at the maximum', () => {
    const full = fill(...Array.from({ length: MAX_QUANTITY + 3 }, () => dress));
    expect(countItems(full)).toBe(MAX_QUANTITY);
  });
});

test('quantities stay between one and the maximum', () => {
  expect(countItems(setQuantity(fill(dress), dress, 0))).toBe(1);
  expect(countItems(setQuantity(fill(dress), dress, 99))).toBe(MAX_QUANTITY);
});

test('removing only takes that line away', () => {
  expect(removeFromCart(fill(dress, bag), dress)).toEqual([{ ...bag, quantity: 1 }]);
});

test('the subtotal multiplies prices by quantities', () => {
  expect(getSubtotal(fill(dress, dress, bag))).toBe(5400 * 2 + 4800);
});

describe('reading a saved cart', () => {
  test('returns what was saved', () => {
    const cart = fill(dress, bag);
    expect(parseCart(JSON.stringify(cart))).toEqual(cart);
  });

  test.each([null, '', '{', '{}', '"text"', 'null'])('ignores %j', (saved) => {
    expect(parseCart(saved)).toEqual([]);
  });

  test('drops lines that no longer make sense', () => {
    const lines = [
      { productId: 'gone', size: 'M', quantity: 1 },
      { ...dress, size: null, quantity: 1 },
      { ...bag, size: 'M', quantity: 1 },
      { ...dress, quantity: 0 },
      { ...dress, quantity: 1.5 },
      null,
      { ...bag, quantity: 2 },
    ];
    expect(parseCart(JSON.stringify(lines))).toEqual([{ ...bag, quantity: 2 }]);
  });
});
