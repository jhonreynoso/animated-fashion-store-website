import { FIRST_LOOK_INDEX, LOOKS } from '../data/looks';
import { isProductId } from '../data/products';
import { getSlot, wrapIndex } from '../lib/carousel';
import { addToBag } from './add-to-bag';
import { announce } from './shared/announcer';
import { cartStore } from './shared/cart-store';
import { getImageIn, getRef, getRefs, getSection, itemAt } from './shared/dom';
import { gsap, prefersReducedMotion } from './shared/motion';

const SWIPE_PX = 44;

const section = getSection('looks');
const stage = getRef(section, 'stage');
const models = getRefs(section, 'model');
const dots = getRefs(section, 'dot');
const looks = getRefs(section, 'look');
let activeIndex: number = FIRST_LOOK_INDEX;
let swap: gsap.core.Timeline | null = null;

function moveModels(): void {
  models.forEach((model, index) => {
    const slot = getSlot(index, activeIndex, models.length);
    model.dataset.slot = slot;
    model.setAttribute('aria-hidden', String(slot !== 'center'));
  });
  dots.forEach((dot, index) => {
    dot.setAttribute('aria-pressed', String(index === activeIndex));
  });
}

/** Each column slides on its own: the old piece leaves through the top and the new one follows. */
function swapPieces(from: HTMLElement, to: HTMLElement, direction: number): void {
  swap?.progress(1);
  if (prefersReducedMotion()) {
    from.hidden = true;
    to.hidden = false;
    return;
  }
  to.hidden = false;
  from.inert = true;
  const leaving = getRefs(from, 'card');
  const entering = getRefs(to, 'card');
  const everything = [...leaving, ...entering, getRef(from, 'heading'), getRef(to, 'heading')];
  swap = gsap
    .timeline({
      onComplete: () => {
        swap = null;
        from.hidden = true;
        from.inert = false;
        gsap.set(everything, { clearProps: 'all' });
      },
    })
    .to(getRef(from, 'heading'), { autoAlpha: 0, duration: 0.2 }, 0)
    .fromTo(
      getRef(to, 'heading'),
      { autoAlpha: 0, y: 10 },
      { autoAlpha: 1, y: 0, duration: 0.3 },
      0.24,
    )
    .to(
      leaving,
      { yPercent: -105 * direction, duration: 0.46, stagger: 0.06, ease: 'power2.inOut' },
      0,
    )
    .fromTo(
      entering,
      { yPercent: 105 * direction },
      { yPercent: 0, duration: 0.5, stagger: 0.06, ease: 'power2.inOut' },
      0.05,
    );
}

function show(index: number, direction: number): void {
  const nextIndex = wrapIndex(index, LOOKS.length);
  if (nextIndex === activeIndex) return;
  const from = itemAt(looks, activeIndex);
  activeIndex = nextIndex;
  moveModels();
  swapPieces(from, itemAt(looks, activeIndex), direction);
  announce(`Look ${itemAt(LOOKS, activeIndex).title}`);
}

const step = (direction: number) => {
  show(activeIndex + direction, direction);
};

function initSwipe(): void {
  let startX: number | null = null;
  stage.addEventListener('pointerdown', ({ clientX }) => {
    startX = clientX;
  });
  stage.addEventListener('pointercancel', () => {
    startX = null;
  });
  stage.addEventListener('pointerup', ({ clientX }) => {
    const distance = startX === null ? 0 : clientX - startX;
    startX = null;
    if (Math.abs(distance) > SWIPE_PX) step(distance < 0 ? 1 : -1);
  });
}

function initQuickAdd(button: HTMLElement): void {
  const { product } = button.dataset;
  if (!isProductId(product)) throw new Error('Quick add button without a product');
  const label = getRef(button, 'label');
  const card = button.closest<HTMLElement>('[data-ref="card"]') ?? section;

  let isFalling = false;

  const render = () => {
    if (isFalling) return;
    const isAdded = cartStore.get().some(({ productId }) => productId === product);
    label.textContent = isAdded ? 'En tu bolsa' : 'Añadir';
    button.dataset.state = isAdded ? 'added' : 'idle';
  };
  cartStore.subscribe(render);
  button.addEventListener('click', () => {
    isFalling = true;
    addToBag({
      productId: product,
      size: null,
      photo: getImageIn(card),
      centerX: stage.getBoundingClientRect().right,
      onLand: () => {
        isFalling = false;
        render();
      },
    });
  });
}

export function initLooks(): void {
  getRef(section, 'previous').addEventListener('click', () => {
    step(-1);
  });
  getRef(section, 'next').addEventListener('click', () => {
    step(1);
  });
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      show(index, index > activeIndex ? 1 : -1);
    });
  });
  models.forEach((model) => {
    model.addEventListener('click', () => {
      if (model.dataset.slot === 'right') step(1);
      if (model.dataset.slot === 'left') step(-1);
    });
  });
  initSwipe();
  getRefs(section, 'quick-add').forEach(initQuickAdd);
}
