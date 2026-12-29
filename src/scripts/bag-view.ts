import { FIRST_LOOK_INDEX, findLookIndex } from '../data/looks';
import { getProduct } from '../data/products';
import type { Cart, CartLine } from '../lib/cart';
import { countItems, getSubtotal, MAX_QUANTITY, removeFromCart, setQuantity } from '../lib/cart';
import { formatPrice } from '../lib/format';
import { announce } from './shared/announcer';
import { cartStore } from './shared/cart-store';
import { cloneTemplate, getRef, getRefs, getSection } from './shared/dom';

const section = getSection('bag');
const lines = getRef(section, 'lines');

const getLineKey = ({ productId, size }: CartLine) => `${productId}/${size ?? ''}`;

function createLine(line: CartLine): HTMLElement {
  const element = cloneTemplate(section, line.productId);
  element.dataset.line = getLineKey(line);
  getRef(element, 'size').textContent = line.size ? ` / Talla ${line.size}` : '';

  const changeQuantity = (step: number) => {
    cartStore.update((cart) => {
      const current = cart.find((other) => getLineKey(other) === getLineKey(line));
      return current ? setQuantity(cart, current, current.quantity + step) : cart;
    });
    announce(`Subtotal ${formatPrice(getSubtotal(cartStore.get()))}`);
  };
  getRef(element, 'less').addEventListener('click', () => {
    changeQuantity(-1);
  });
  getRef(element, 'more').addEventListener('click', () => {
    changeQuantity(1);
  });
  getRef(element, 'remove').addEventListener('click', () => {
    cartStore.update((cart) => removeFromCart(cart, line));
    announce(`${getProduct(line.productId).name} ya no está en tu bolsa.`);
    // The button has just disappeared, so the keyboard goes back to the title.
    getRef(section, 'title').focus();
  });
  return element;
}

function updateLine(element: HTMLElement, { productId, quantity }: CartLine): void {
  getRef(element, 'quantity').textContent = String(quantity);
  getRef(element, 'price').textContent = formatPrice(getProduct(productId).price * quantity);
  getRef(element, 'less', HTMLButtonElement).disabled = quantity === 1;
  getRef(element, 'more', HTMLButtonElement).disabled = quantity === MAX_QUANTITY;
}

/** Keeps the lines that are still there, so the button being used does not lose the focus. */
function renderLines(cart: Cart): void {
  const existing = new Map(
    [...lines.children].map((child) => [(child as HTMLElement).dataset.line, child as HTMLElement]),
  );
  const keys = new Set(cart.map(getLineKey));
  for (const [key, element] of existing) if (!key || !keys.has(key)) element.remove();
  for (const line of cart) {
    const kept = existing.get(getLineKey(line));
    const element = kept ?? createLine(line);
    updateLine(element, line);
    if (!kept) lines.append(element);
  }
}

function render(cart: Cart): void {
  const isEmpty = cart.length === 0;
  renderLines(cart);
  getRef(section, 'count').textContent = String(countItems(cart)).padStart(2, '0');
  getRef(section, 'subtotal').textContent = formatPrice(getSubtotal(cart));
  getRef(section, 'empty').hidden = !isEmpty;
  getRef(section, 'summary').hidden = isEmpty;
  getRef(section, 'note').textContent = '';

  const lastPiece = cart.at(-1);
  const lookIndex = lastPiece ? findLookIndex(lastPiece.productId) : FIRST_LOOK_INDEX;
  getRefs(section, 'model').forEach((model, index) => {
    model.hidden = index !== lookIndex;
  });
}

export function initBagView(): void {
  cartStore.subscribe(render);
  getRef(section, 'checkout').addEventListener('click', () => {
    getRef(section, 'note').textContent = 'Esto es una demostración: no se cobró ni se envió nada.';
  });
}
