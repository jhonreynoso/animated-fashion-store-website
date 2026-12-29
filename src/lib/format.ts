import { SITE } from '../data/site';

/** Written by hand because the thousands separator of `es-DO` depends on the browser. */
export function formatPrice(amount: number): string {
  return `${SITE.currencyPrefix} ${String(amount).replace(/\B(?=(\d{3})+$)/g, ',')}`;
}

/** Position in a list as shown on screen: the first item is "01". */
export function formatOrdinal(index: number): string {
  return String(index + 1).padStart(2, '0');
}
