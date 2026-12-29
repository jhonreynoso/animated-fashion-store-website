import { countItems } from '../lib/cart';
import type { ViewName } from '../lib/routes';
import { cartStore } from './shared/cart-store';
import { getRef, getRefs, getSection } from './shared/dom';
import { gsap, prefersReducedMotion } from './shared/motion';

const header = getSection('header');
const count = getRef(header, 'count');
let isHeld = false;

function renderCount(): void {
  const items = countItems(cartStore.get());
  const hasChanged = count.textContent !== String(items);
  count.textContent = String(items);
  count.toggleAttribute('data-filled', items > 0);
  if (hasChanged && items > 0 && !prefersReducedMotion()) {
    gsap.fromTo(count, { scale: 1.45 }, { scale: 1, duration: 0.5, ease: 'back.out(2.5)' });
  }
}

/** The number waits until the piece has landed in the shopping bag. */
export function holdCount(): void {
  isHeld = true;
}

export function releaseCount(): void {
  isHeld = false;
  renderCount();
}

export function markCurrentView(view: ViewName): void {
  for (const link of getRefs(header, 'link')) {
    if (link.dataset.viewLink === view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

export function initHeader(): void {
  cartStore.subscribe(() => {
    if (!isHeld) renderCount();
  });
}
