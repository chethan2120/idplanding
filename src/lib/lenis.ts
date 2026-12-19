import type Lenis from "lenis";

// Module-level handle so any component can drive the one Lenis instance.
let instance: Lenis | null = null;
export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;

export const HEADER_OFFSET = 80;

/** Absolute page Y of a section, measured now (pins/spacers included). */
const targetY = (el: HTMLElement) => Math.max(0, el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);

/** Scroll to an element id (without #). Uses Lenis when active. */
export function scrollToId(id: string, immediate = false) {
  const el = document.getElementById(id);
  if (!el) return false;
  const y = targetY(el);
  if (instance) instance.scrollTo(y, { immediate, force: true });
  else window.scrollTo({ top: y, behavior: immediate ? "auto" : "smooth" });
  return true;
}
