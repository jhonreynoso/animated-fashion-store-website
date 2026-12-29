import { gsap } from 'gsap';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/** Read on every use, so changing the setting takes effect without reloading. */
export const prefersReducedMotion = () => reducedMotion.matches;

export { gsap };
