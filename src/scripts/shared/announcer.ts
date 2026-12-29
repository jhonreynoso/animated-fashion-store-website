import { getRef } from './dom';

/** Tells screen readers about a change that is only visible on screen. */
export function announce(message: string): void {
  getRef(document, 'announcer').textContent = message;
}
