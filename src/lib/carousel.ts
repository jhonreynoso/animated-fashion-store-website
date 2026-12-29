export type Slot = 'center' | 'left' | 'right';

/** Always returns a valid position, also going back from the first one. */
export function wrapIndex(index: number, length: number): number {
  return ((index % length) + length) % length;
}

/** Place of each model on stage: the active one in the center and its neighbours at the sides. */
export function getSlot(index: number, activeIndex: number, length: number): Slot {
  const steps = wrapIndex(index - activeIndex, length);
  if (steps === 0) return 'center';
  return steps === 1 ? 'right' : 'left';
}
