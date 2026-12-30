import { createStore } from "./store.js";

export const openItem = createStore(null); // the project shown in the popup, or null
export const hooks = { open() {}, close() {} }; // the smooth-scroll script pauses and resumes here

let from = null;
export function openLightbox(item) {
  from = document.activeElement;
  document.body.style.overflow = "hidden";
  hooks.open();
  openItem.set(item);
}
export function closeLightbox() {
  if (!openItem.get()) return;
  document.body.style.overflow = "";
  openItem.set(null);
  hooks.close();
  from?.focus?.({ preventScroll: true });
}
