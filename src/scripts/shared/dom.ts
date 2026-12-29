type ElementType<T extends Element> = abstract new () => T;

/**
 * Finds the element marked `data-ref="name"` inside a section. Throws when the markup and the
 * scripts no longer agree, instead of failing later with a confusing error.
 */
export function getRef(root: ParentNode, name: string): HTMLElement;
export function getRef<T extends Element>(root: ParentNode, name: string, type: ElementType<T>): T;
export function getRef(
  root: ParentNode,
  name: string,
  type: ElementType<Element> = HTMLElement,
): Element {
  const element = root.querySelector(`[data-ref="${name}"]`);
  if (!element) throw new Error(`Missing element: [data-ref="${name}"]`);
  if (!(element instanceof type)) throw new Error(`[data-ref="${name}"] is not a ${type.name}`);
  return element;
}

export function getRefs(root: ParentNode, name: string): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(`[data-ref="${name}"]`)];
}

export function getSection(name: string): HTMLElement {
  const section = document.querySelector<HTMLElement>(`[data-section="${name}"]`);
  if (!section) throw new Error(`Missing section: ${name}`);
  return section;
}

export function getImageIn(root: ParentNode): HTMLImageElement {
  const image = root.querySelector('img');
  if (!image) throw new Error('Missing image');
  return image;
}

/** Copies the only child of the `<template data-template="name">` found inside `root`. */
export function cloneTemplate(root: ParentNode, name: string): HTMLElement {
  const template = root.querySelector<HTMLTemplateElement>(`template[data-template="${name}"]`);
  const content = template?.content.firstElementChild;
  if (!content) throw new Error(`Missing or empty template: ${name}`);
  return document.importNode(content, true) as HTMLElement;
}

/** Item at a position that is known to exist. */
export function itemAt<T>(items: ArrayLike<T>, index: number): T {
  const item = items[index];
  if (item === undefined) throw new Error(`No item at position ${index}`);
  return item;
}

/** Moves the keyboard and the screen reader to the title of what has just appeared. */
export function focusTitle(root: ParentNode): void {
  root.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
}
