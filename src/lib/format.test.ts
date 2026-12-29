import { expect, test } from 'vitest';

import { formatOrdinal, formatPrice } from './format';

test('prices carry the currency and separate thousands', () => {
  expect(formatPrice(490)).toBe('RD$ 490');
  expect(formatPrice(5400)).toBe('RD$ 5,400');
  expect(formatPrice(1234567)).toBe('RD$ 1,234,567');
});

test('ordinals start at 01', () => {
  expect(formatOrdinal(0)).toBe('01');
  expect(formatOrdinal(9)).toBe('10');
});
