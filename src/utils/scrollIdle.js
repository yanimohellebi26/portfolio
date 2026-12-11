/**
 * Shared "is the user scrolling right now?" signal.
 * Decorative canvases skip their frames while scrolling so the browser can spend
 * the whole frame budget on the scroll itself, then resume shortly after.
 */
let scrolling = false;
let timer = null;
let installed = false;

function install() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  window.addEventListener(
    "scroll",
    () => {
      scrolling = true;
      clearTimeout(timer);
      timer = setTimeout(() => {
        scrolling = false;
      }, 150);
    },
    { passive: true },
  );
}

export function isScrolling() {
  install();
  return scrolling;
}
