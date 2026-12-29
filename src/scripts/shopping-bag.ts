import { getRef, getSection } from './shared/dom';
import { gsap, prefersReducedMotion } from './shared/motion';

/** Proportions of the photo of the bag, from 0 to 1. */
const MOUTH = { x: 0.52, y: 0.33 };
/** Space for the piece behind the front panel. */
const INSIDE = { width: 0.62, height: 0.46 };
/** The piece is still a little bigger while it hovers over the bag. */
const HOVER_SCALE = 1.35;

interface BagAnimation {
  /** Photo that travels to the bag. */
  photo: HTMLImageElement;
  /** Horizontal center of the bag, in pixels of the window. */
  centerX: number;
  onLand: () => void;
}

const scene = getSection('shopping-bag');
const back = getRef(scene, 'back');
const front = getRef(scene, 'front');
let running: gsap.core.Timeline | null = null;

function createFallingPiece(photo: HTMLImageElement, box: DOMRect): HTMLImageElement {
  const piece = photo.cloneNode() as HTMLImageElement;
  for (const { name } of [...piece.attributes]) {
    if (name.startsWith('data-')) piece.removeAttribute(name);
  }
  piece.className = 'falling-piece';
  piece.alt = '';
  piece.loading = 'eager';
  piece.style.cssText = `width: ${box.width}px; height: ${box.height}px`;
  gsap.set(piece, { x: box.x, y: box.y });
  return piece;
}

/** Keeps the whole bag on screen, also on a phone. */
function placeBag(centerX: number): { x: number; y: number; width: number; height: number } {
  const width = back.offsetWidth;
  const x = gsap.utils.clamp(8, Math.max(8, window.innerWidth - width - 8), centerX - width / 2);
  gsap.set([back, front], { x });
  return { x, y: back.offsetTop, width, height: back.offsetHeight };
}

/** The bag rises, the piece jumps in an arc, drops inside, and the bag leaves. */
export function dropIntoBag({ photo, centerX, onLand }: BagAnimation): void {
  running?.progress(1);
  const box = photo.getBoundingClientRect();
  if (prefersReducedMotion() || box.width === 0) {
    onLand();
    return;
  }

  scene.hidden = false;
  const bag = placeBag(centerX);
  const piece = createFallingPiece(photo, box);
  front.before(piece);

  const scale = Math.min(
    (bag.width * INSIDE.width) / box.width,
    (bag.height * INSIDE.height) / box.height,
    1 / HOVER_SCALE,
  );
  const mouthY = bag.y + bag.height * MOUTH.y;
  // GSAP scales from the center, so positions are those of the full-size photo.
  const x = bag.x + bag.width * MOUTH.x - box.width / 2;
  const hoverY = mouthY - (box.height * scale * HOVER_SCALE) / 2 - box.height / 2;
  const insideY = mouthY + bag.height * 0.06 + (box.height * scale) / 2 - box.height / 2;
  const tilt = box.x + box.width / 2 > bag.x + bag.width / 2 ? -14 : 14;

  running = gsap
    .timeline({
      onComplete: () => {
        running = null;
        piece.remove();
        scene.hidden = true;
        gsap.set(photo, { clearProps: 'opacity,visibility' });
      },
    })
    .set(photo, { autoAlpha: 0 })
    .fromTo(
      [back, front],
      { y: window.innerHeight - bag.y },
      { y: 0, duration: 0.5, ease: 'power3.out' },
      0,
    )
    .to(piece, { x, duration: 0.55, ease: 'sine.inOut' }, 0.1)
    .to(piece, { y: hoverY, duration: 0.55, ease: 'back.out(1.6)' }, 0.1)
    .to(
      piece,
      { scale: scale * HOVER_SCALE, rotation: tilt, duration: 0.55, ease: 'sine.out' },
      0.1,
    )
    .to(piece, { y: insideY, scale, rotation: 0, duration: 0.32, ease: 'power2.in' })
    .set(piece, { autoAlpha: 0 })
    .call(onLand)
    .to([back, front], { scaleY: 0.965, transformOrigin: '50% 100%', duration: 0.09 })
    .to([back, front], { scaleY: 1, duration: 0.45, ease: 'elastic.out(1.1, 0.5)' })
    .to(photo, { autoAlpha: 1, duration: 0.4 }, '-=0.15')
    .to([back, front], { y: window.innerHeight - bag.y, duration: 0.42, ease: 'power2.in' }, '<');
}
