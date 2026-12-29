import type { ProductId, Size } from '../data/products';
import { getProduct } from '../data/products';
import { addToCart } from '../lib/cart';
import { holdCount, releaseCount } from './header';
import { announce } from './shared/announcer';
import { cartStore } from './shared/cart-store';
import { dropIntoBag } from './shopping-bag';

interface Addition {
  productId: ProductId;
  size: Size | null;
  photo: HTMLImageElement;
  centerX: number;
  onLand: () => void;
}

/** The piece is saved at once. The animation only decides when the change is shown. */
export function addToBag({ productId, size, photo, centerX, onLand }: Addition): void {
  holdCount();
  cartStore.update((cart) => addToCart(cart, { productId, size }));
  const { name } = getProduct(productId);
  announce(`${name}${size ? `, talla ${size},` : ''} está en tu bolsa.`);
  dropIntoBag({
    photo,
    centerX,
    onLand: () => {
      releaseCount();
      onLand();
    },
  });
}
