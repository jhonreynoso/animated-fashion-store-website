import type { ProductId } from '../data/products';
import { SIZES } from '../data/products';
import { addToBag } from './add-to-bag';
import { getImageIn, getRef } from './shared/dom';
import { gsap, prefersReducedMotion } from './shared/motion';

const ADDED_MS = 2600;

function askForSize(form: HTMLFormElement): void {
  getRef(form, 'error').textContent = 'Elige una talla para añadirla a tu bolsa.';
  form.querySelector<HTMLInputElement>('input[name="size"]')?.focus();
  if (prefersReducedMotion()) return;
  gsap.fromTo(
    getRef(form, 'sizes'),
    { x: -7 },
    { x: 0, duration: 0.5, ease: 'elastic.out(1.4, 0.25)', clearProps: 'x' },
  );
}

/** Size choice and "add" button of one piece. */
export function initPieceForm(detail: HTMLElement, productId: ProductId): void {
  const form = getRef(detail, 'form', HTMLFormElement);
  const button = getRef(form, 'add');
  const label = getRef(button, 'label');
  const photo = getRef(detail, 'photo');
  const initialLabel = label.textContent;
  let resetTimer = 0;

  const showAdded = () => {
    label.textContent = 'Está en tu bolsa';
    button.dataset.state = 'added';
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      label.textContent = initialLabel;
      delete button.dataset.state;
    }, ADDED_MS);
  };

  form.addEventListener('change', () => {
    getRef(form, 'error').textContent = '';
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const chosen = new FormData(form).get('size');
    const size = SIZES.find((known) => known === chosen);
    if (!size) {
      askForSize(form);
      return;
    }
    const box = photo.getBoundingClientRect();
    addToBag({
      productId,
      size,
      photo: getImageIn(photo),
      centerX: box.x + box.width / 2,
      onLand: showAdded,
    });
  });
}
