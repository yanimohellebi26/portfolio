import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Scroll handling between pages:
 * - new navigation (link click): start at the top, before the new page is painted, or at the
 *   place the link names (/research#w-whypath) when the page has it;
 * - back / forward: come back to where the visitor was on that page;
 *   The title of the new page takes the focus, which makes a screen reader announce the page;
 * - same page, address rewritten in place (a filter of the projects list): stay put.
 */
const positions = new Map();

function ScrollToTop() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const currentKey = useRef(location.key);
  const currentPath = useRef(location.pathname);

  // Record the position of the current entry as the visitor scrolls (one write per frame).
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        positions.set(currentKey.current, window.scrollY);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useLayoutEffect(() => {
    const samePage = currentPath.current === location.pathname;
    currentKey.current = location.key;
    currentPath.current = location.pathname;
    const saved = positions.get(location.key);
    if (navigationType === "POP" && saved !== undefined) {
      window.scrollTo(0, saved);
      // Content (images, cards) can still grow during the first frames: retry once.
      requestAnimationFrame(() => window.scrollTo(0, saved));
    } else if (!(samePage && navigationType === "REPLACE")) {
      const place = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
      if (place?.scrollIntoView) place.scrollIntoView({ block: "start" });
      else window.scrollTo(0, 0);
      const title = !place && !samePage && navigationType !== "POP" && document.querySelector("#main-content h1");
      if (title) {
        title.tabIndex = -1;
        title.focus({ preventScroll: true });
      }
    }
  }, [location.key, location.pathname, location.hash, navigationType]);

  return null;
}

export default ScrollToTop;
