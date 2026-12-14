import React, { useEffect, useRef } from "react";

const matches = (query) => typeof window.matchMedia === "function" && window.matchMedia(query).matches;

/**
 * A soft light that follows the mouse over the page, and tells the block under the pointer where
 * the pointer is (--px and --py, from the block's corner), so the sheet of a block that comes
 * forward is lit at that spot (see .lift and .pointer-light in index.css).
 *
 * The light is one disc moved by the compositor, on a layer between the page and what is read:
 * it never covers a word or a picture. It exists for a mouse only, and not for a visitor who asked
 * for less motion; a finger and a keyboard meet the plain page.
 */
export default function PointerLight() {
  const disc = useRef(null);

  useEffect(() => {
    const light = disc.current;
    if (!light || !matches("(hover: hover) and (pointer: fine)") || matches("(prefers-reduced-motion: reduce)")) return undefined;
    let frame = 0;
    let x = 0;
    let y = 0;
    let over = null;

    const paint = () => {
      frame = 0;
      light.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      light.dataset.on = "";
      const block = over?.closest?.(".lift");
      if (!block) return;
      const box = block.getBoundingClientRect();
      block.style.setProperty("--px", `${Math.round(x - box.left)}px`);
      block.style.setProperty("--py", `${Math.round(y - box.top)}px`);
    };
    const ask = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };
    const move = (event) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      over = event.target;
      ask();
    };
    // The page moves under a pointer that stays still: another block is now under it.
    const scroll = () => {
      if (!("on" in light.dataset)) return;
      over = document.elementFromPoint(x, y);
      ask();
    };
    const leave = () => {
      delete light.dataset.on;
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("blur", leave);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("blur", leave);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <div ref={disc} className="pointer-light no-print" aria-hidden="true" />;
}
