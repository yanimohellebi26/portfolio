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
