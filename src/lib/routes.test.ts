import { expect, test } from 'vitest';

import { getPieceHref, HOME, parseRoute } from './routes';

test.each(['', '#', '#looks'])('%j is the home view', (hash) => {
  expect(parseRoute(hash)).toEqual(HOME);
});

test('each view has its address', () => {
  expect(parseRoute('#rail')).toEqual({ view: 'rail', productId: null });
  expect(parseRoute('#bag')).toEqual({ view: 'bag', productId: null });
});

test('a piece opens on top of the rail', () => {
  expect(parseRoute(getPieceHref('emerald-dress'))).toEqual({
    view: 'rail',
    productId: 'emerald-dress',
  });
});

test.each(['#content', '#piece-', '#piece-unknown', '#piece-chocolate-bag'])(
  '%s is not a view',
  (hash) => {
    expect(parseRoute(hash)).toBeNull();
  },
);
