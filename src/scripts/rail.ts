import type { ProductId } from '../data/products';
import { isProductId } from '../data/products';
import { initPieceForm } from './piece-form';
import { getImageIn, getRef, getRefs, getSection } from './shared/dom';
import { gsap, prefersReducedMotion } from './shared/motion';

const FADED = 0.13;
const MAX_NUDGE_DEGREES = 9;

const section = getSection('rail');
const browse = getRef(section, 'browse');
const caption = getRef(section, 'caption');
const garments = getRefs(section, 'garment');
const details = getRefs(section, 'detail');
let openId: ProductId | null = null;
let running: gsap.core.Timeline | null = null;

const findByProduct = (elements: HTMLElement[], id: ProductId): HTMLElement => {
  const element = elements.find(({ dataset }) => dataset.product === id);
  if (!element) throw new Error(`Missing element of ${id}`);
  return element;
};

/** The garments arrive swinging, as if someone had just pushed them along the rail. */
export function swingGarments(): void {
  if (prefersReducedMotion()) return;
  gsap.fromTo(
    garments,
    { rotation: 15, x: 70 },
    {
      rotation: 0,
      x: 0,
      duration: 1.7,
      ease: 'elastic.out(1, 0.42)',
      stagger: 0.045,
      clearProps: 'transform',
    },
  );
}

/** A fast pointer pushes the garment, which then swings back to rest. */
function nudge(garment: HTMLElement, movementX: number): void {
  if (prefersReducedMotion() || openId) return;
  const angle = gsap.utils.clamp(-MAX_NUDGE_DEGREES, MAX_NUDGE_DEGREES, -movementX * 0.6);
  if (Math.abs(angle) < 1) return;
  gsap
    .timeline({ defaults: { overwrite: true } })
    .to(garment, { rotation: angle, duration: 0.14, ease: 'power2.out' })
    .to(garment, { rotation: 0, duration: 1.5, ease: 'elastic.out(1, 0.3)' });
}

function setOpen(id: ProductId | null): void {
  openId = id;
  section.toggleAttribute('data-open', id !== null);
  browse.inert = id !== null;
  for (const detail of details) detail.hidden = detail.dataset.product !== id;
}

/** Moves the photo between its place on the rail and its place in the detail. */
function getOffset(garment: HTMLElement, detail: HTMLElement): gsap.TweenVars {
  const start = getImageIn(garment).getBoundingClientRect();
  const end = getImageIn(detail).getBoundingClientRect();
  if (start.width === 0 || end.width === 0) return {};
  return {
    x: start.x + start.width / 2 - end.x - end.width / 2,
    y: start.y - end.y,
    scale: start.height / end.height,
  };
}

function openPiece(id: ProductId): void {
  const garment = findByProduct(garments, id);
  const detail = findByProduct(details, id);
  // Out of the way of the pushes that the pointer may have left halfway.
  gsap.killTweensOf(garments);
  gsap.set(garments, { clearProps: 'transform' });
  setOpen(id);
  const photo = getRef(detail, 'photo');
  const others = garments.filter((other) => other !== garment);
  gsap.set(garment, { autoAlpha: 0 });
  if (prefersReducedMotion()) {
    gsap.set(others, { opacity: FADED });
    gsap.set(caption, { autoAlpha: 0 });
    return;
  }
  running = gsap
    .timeline()
    .to(caption, { autoAlpha: 0, duration: 0.22 }, 0)
    .to(others, { opacity: FADED, duration: 0.5 }, 0)
    .fromTo(
      photo,
      { ...getOffset(garment, detail), transformOrigin: '50% 0%' },
      { x: 0, y: 0, scale: 1, duration: 0.65, ease: 'power3.inOut' },
      0,
    )
    .fromTo(photo, { rotation: 0 }, { rotation: -9, duration: 0.28, ease: 'sine.out' }, 0)
    .to(photo, { rotation: 0, duration: 1.3, ease: 'elastic.out(1, 0.4)' }, 0.28)
    .fromTo(
      getRef(detail, 'form').children,
      // Only the opacity: a title with hidden visibility could not receive the focus.
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, ease: 'power2.out', clearProps: 'all' },
      0.25,
    );
}

/** Going straight from one piece to another, the first one does not travel back. */
function closePiece(id: ProductId, isReplaced: boolean): void {
  const garment = findByProduct(garments, id);
  const detail = findByProduct(details, id);
  const finish = () => {
    setOpen(null);
    gsap.set([...garments, caption, getRef(detail, 'photo')], { clearProps: 'all' });
  };
  if (isReplaced || prefersReducedMotion() || section.hidden) {
    finish();
    return;
  }
  running = gsap
    .timeline({ onComplete: finish })
    .to(getRef(detail, 'form'), { autoAlpha: 0, duration: 0.2, clearProps: 'all' }, 0)
    .to(garments, { opacity: 1, duration: 0.45 }, 0)
    .to(caption, { autoAlpha: 1, duration: 0.45 }, 0)
    .to(
      getRef(detail, 'photo'),
      { ...getOffset(garment, detail), rotation: 0, duration: 0.55, ease: 'power3.inOut' },
      0,
    );
}

/** Shows a piece over the rail, or only the rail. */
export function showPiece(id: ProductId | null): void {
  running?.progress(1);
  running = null;
  if (id === openId) return;
  if (openId) closePiece(openId, id !== null);
  if (id) openPiece(id);
}

export function getOpenPiece(): HTMLElement | null {
  return openId ? findByProduct(details, openId) : null;
}

export function initRail(): void {
  for (const garment of garments) {
    garment.addEventListener('pointerenter', ({ movementX, pointerType }) => {
      if (pointerType === 'mouse') nudge(garment, movementX);
    });
  }
  for (const detail of details) {
    const { product } = detail.dataset;
    if (!isProductId(product)) throw new Error('Detail without a product');
    initPieceForm(detail, product);
  }
}
