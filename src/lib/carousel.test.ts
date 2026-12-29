import { expect, test } from 'vitest';

import { getSlot, wrapIndex } from './carousel';

test('indexes wrap around both ends', () => {
  expect(wrapIndex(3, 3)).toBe(0);
  expect(wrapIndex(-1, 3)).toBe(2);
});

test('the next look waits on the right and the previous one on the left', () => {
  expect([0, 1, 2].map((index) => getSlot(index, 1, 3))).toEqual(['left', 'center', 'right']);
  expect([0, 1, 2].map((index) => getSlot(index, 2, 3))).toEqual(['right', 'left', 'center']);
});
