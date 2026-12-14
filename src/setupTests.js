// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// jsdom implements neither canvas drawing nor scrolling. The decorative canvases
// already bail out when getContext() returns null, so stub both to keep the
// test output free of "Not implemented" noise.
HTMLCanvasElement.prototype.getContext = () => null;
window.scrollTo = () => {};
// Nor does it play media: a demo clip "plays" at once and silently. jsdom also fires `volumechange`
// in the middle of the assignment to `muted`, which React 17 reports as an update during rendering;
// browsers fire it afterwards, so here `muted` is a plain value.
window.HTMLMediaElement.prototype.play = () => Promise.resolve();
window.HTMLMediaElement.prototype.pause = () => {};
Object.defineProperty(window.HTMLMediaElement.prototype, "muted", { configurable: true, writable: true, value: false });
