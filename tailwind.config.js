/** @type {import('tailwindcss').Config} */

/* Colours are CSS variables (see src/index.css) so the light and dark themes share one set of classes. */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  content: ["./public/index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        // Latin Modern is the typeface of the PDF résumé (LaTeX); Fira Sans carries text and controls.
        display: ["'LM Roman 17'", "'Latin Modern Roman'", "'LM Roman Fallback'", "Georgia", "'Times New Roman'", "serif"],
        sans: ["'Fira Sans'", "'Fira Sans Fallback'", "system-ui", "-apple-system", "'Segoe UI'", "Roboto", "sans-serif"],
      },
      colors: {
        paper: token("paper"),
        wash: token("wash"),
        lit: token("lit"),
        ink: token("ink"),
        soft: token("soft"),
        line: token("line"),
        edge: token("edge"),
        plate: token("plate"),
        plateUp: token("plate-up"),
        plateLine: token("plate-line"),
        onplate: token("on-plate"),
        onplateSoft: token("on-plate-soft"),
        signal: token("signal"),
        signalDeep: token("signal-deep"),
        onsignal: token("on-signal"),
        ok: token("ok"),
        bad: token("bad"),
      },
      maxWidth: {
        page: "72rem",
        measure: "42rem",
      },
      boxShadow: {
        lift: "0 18px 50px rgb(var(--shadow) / 0.2), 0 2px 6px rgb(var(--shadow) / 0.12)",
      },
    },
  },
  plugins: [],
};
