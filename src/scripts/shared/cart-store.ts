import type { Cart } from '../../lib/cart';
import { parseCart } from '../../lib/cart';

const STORAGE_KEY = 'orla-cart';

type Listener = (cart: Cart) => void;

const listeners = new Set<Listener>();

/** Private windows and strict settings can forbid storage. The bag then lasts for the visit. */
function readStorage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStorage(cart: Cart): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Nothing to do: the cart is still in memory.
  }
}

let current = parseCart(readStorage());

function replace(cart: Cart): void {
  current = cart;
  for (const listener of listeners) listener(current);
}

export const cartStore = {
  get: () => current,

  update(change: (cart: Cart) => Cart): void {
    replace(change(current));
    writeStorage(current);
  },

  /** Calls the listener now and after every change. */
  subscribe(listener: Listener): void {
    listeners.add(listener);
    listener(current);
  },
};

// Another tab of the store changed the bag.
window.addEventListener('storage', ({ key, newValue }) => {
  if (key === STORAGE_KEY) replace(parseCart(newValue));
});
