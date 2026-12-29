import type { Route, ViewName } from '../lib/routes';
import { HOME, parseRoute } from '../lib/routes';
import { markCurrentView } from './header';
import { getOpenPiece, showPiece, swingGarments } from './rail';
import { focusTitle, getSection } from './shared/dom';
import { gsap, prefersReducedMotion } from './shared/motion';

let current = HOME;
let running: gsap.core.Timeline | null = null;

/** "Keep shopping" pushes the bag to the right. Every other change is a quick fade. */
function animate(from: HTMLElement, to: HTMLElement, isLeavingBag: boolean): void {
  const finish = () => {
    running = null;
    from.hidden = true;
    from.inert = false;
    gsap.set([from, to], { clearProps: 'opacity,visibility,transform' });
  };
  if (prefersReducedMotion()) {
    finish();
    return;
  }
  from.inert = true;
  running = gsap.timeline({ onComplete: finish });
  if (isLeavingBag) {
    running
      .to(from, { xPercent: 100, duration: 0.7, ease: 'power3.inOut' }, 0)
      .fromTo(to, { xPercent: -100 }, { xPercent: 0, duration: 0.7, ease: 'power3.inOut' }, 0);
    return;
  }
  running
    .to(from, { autoAlpha: 0, duration: 0.2, ease: 'power1.in' }, 0)
    .fromTo(to, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power1.out' }, 0.12);
}

function changeView(fromName: ViewName, toName: ViewName): void {
  running?.progress(1);
  const to = getSection(toName);
  to.hidden = false;
  window.scrollTo({ top: 0, behavior: 'instant' });
  animate(getSection(fromName), to, fromName === 'bag' && toName === 'looks');
}

function goTo(route: Route): void {
  const hasNewView = route.view !== current.view;
  if (!hasNewView && route.productId === current.productId) return;
  const previousView = current.view;
  current = route;
  if (hasNewView) changeView(previousView, route.view);
  if (hasNewView && route.view === 'rail' && !route.productId) swingGarments();
  showPiece(route.productId);
  if (route.productId) window.scrollTo({ top: 0, behavior: 'instant' });
  markCurrentView(route.view);
}

/** The address decides what is on screen, so links, sharing and the back button just work. */
export function initViews(): void {
  const initial = parseRoute(window.location.hash);
  if (initial) goTo(initial);
  running?.progress(1);
  markCurrentView(current.view);

  window.addEventListener('hashchange', () => {
    const route = parseRoute(window.location.hash);
    if (!route) return;
    goTo(route);
    focusTitle(getOpenPiece() ?? getSection(route.view));
  });
}
