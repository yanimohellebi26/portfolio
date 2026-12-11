import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { isScrolling } from "../../utils/scrollIdle";

/* Classes used in my LE2I internship data (synthetic Blender houses). */
const CLASSES = [
  { id: 0, fr: "Sol", en: "Ground", rgb: [92, 80, 140] },
  { id: 1, fr: "Murs", en: "Walls", rgb: [165, 128, 255] },
  { id: 2, fr: "Toit", en: "Roof", rgb: [199, 112, 240] },
  { id: 3, fr: "Porte", en: "Door", rgb: [244, 114, 182] },
  { id: 4, fr: "Fenêtres", en: "Windows", rgb: [103, 232, 249] },
];

/* Small deterministic PRNG so the cloud is identical on every visit. */
function prng(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Procedural gable house sampled as a LiDAR-like point cloud: [x, y, z, class]. */
function buildHouse() {
  const r = prng(7);
  const pts = [];
  const jitter = () => (r() - 0.5) * 0.02;
  const push = (x, y, z, c) => pts.push([x + jitter(), y + jitter() - 0.62, z + jitter(), c]);
  const W = 0.8;
  const D = 0.58;
  const H = 0.85;
  const RH = 1.38;
  const isDoor = (x, y) => Math.abs(x) < 0.14 && y < 0.52;
  const isWinFront = (x, y) => y > 0.48 && y < 0.72 && ((x > -0.62 && x < -0.32) || (x > 0.32 && x < 0.62));
  const isWinSide = (z, y) => y > 0.48 && y < 0.72 && Math.abs(z) < 0.17;

  for (let i = 0; i < 1100; i += 1) {
    const x = (r() * 2 - 1) * 1.55;
    const z = (r() * 2 - 1) * 1.55;
    if (Math.abs(x) < W + 0.02 && Math.abs(z) < D + 0.02) continue;
    push(x, 0, z, 0);
  }
  for (let i = 0; i < 1300; i += 1) {
    const x = (r() * 2 - 1) * W;
    const y = r() * H;
    const front = r() < 0.5;
    let c = 1;
    if (front && isDoor(x, y)) c = 3;
    else if (isWinFront(x, y)) c = 4;
    push(x, y, front ? D : -D, c);
  }
  for (let i = 0; i < 900; i += 1) {
    const z = (r() * 2 - 1) * D;
    const y = r() * H;
    push(r() < 0.5 ? W : -W, y, z, isWinSide(z, y) ? 4 : 1);
  }
  for (let i = 0; i < 280; i += 1) {
    const t = r();
    const half = (D + 0.1) * (1 - t);
    push(r() < 0.5 ? W : -W, H + t * (RH - H), (r() * 2 - 1) * half, 1);
  }
  for (let i = 0; i < 1150; i += 1) {
    const t = r();
    const side = r() < 0.5 ? 1 : -1;
    push((r() * 2 - 1) * (W + 0.1), H + t * (RH - H), side * (D + 0.12) * (1 - t), 2);
  }
  return pts;
}

const POINTS = buildHouse();

export default function PointCloud() {
  const { language } = useLanguage();
  const fr = language === "fr";
  const canvasRef = useRef(null);
  const [segmented, setSegmented] = useState(false);
  const [focus, setFocus] = useState(null);
  const [touched, setTouched] = useState(false);
  const state = useRef({ rotY: 0.7, rotX: 0.32, progress: 0, segmented: false, focus: null, drag: null });

  state.current.segmented = segmented;
  state.current.focus = focus;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext?.("2d");
    if (!canvas || !ctx) return undefined;
    const s = state.current;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const n = POINTS.length;
    const px = new Float32Array(n);
    const py = new Float32Array(n);
    const pz = new Float32Array(n);
    const order = new Uint16Array(n).map((_, i) => i);
    // Normalised height (0 bottom → 1 top) drives the "segmentation sweep".
    const height = POINTS.map((p) => (p[1] + 0.62) / 1.4);
    let width = 0;
    let heightPx = 0;
    let dpr = 1;
    let frame = 0;
    let visible = true;
    let last = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      heightPx = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(heightPx * dpr);
    };
    resize();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);

    // Steady-state rendering batches points into (colour × opacity) buckets: one
    // fillStyle + one fill() per bucket instead of 4 500 style changes and a sort.
    // Opacity grows with nearness, so drawing faint buckets first keeps depth order.
    const ALPHA_LEVELS = 8;
    const buckets = Array.from({ length: (CLASSES.length + 1) * ALPHA_LEVELS }, () => []);
    const FRAME_MS = 1000 / 30;
    let lastPaint = 0;

    const draw = (now) => {
      frame = visible && !document.hidden ? requestAnimationFrame(draw) : 0;
      // Skip frames while the page scrolls (the scroll gets the whole frame budget)
      // and cap the demo at 30 fps unless the visitor is dragging it.
      if ((isScrolling() && !s.drag) || (!s.drag && now - lastPaint < FRAME_MS)) {
        if (isScrolling()) last = now;
        return;
      }
      lastPaint = now;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!s.drag && !reduce) s.rotY += dt * 0.22;
      const target = s.segmented ? 1 : 0;
      s.progress += Math.sign(target - s.progress) * Math.min(Math.abs(target - s.progress), dt * 1.4);
      if (reduce) s.progress = target;

      const raw = [232, 226, 255];
      const cy = Math.cos(s.rotY);
      const sy = Math.sin(s.rotY);
      const cx = Math.cos(s.rotX);
      const sx = Math.sin(s.rotX);
      const f = Math.min(width, heightPx) * 1.3;
      const camera = 3.6;

      for (let i = 0; i < n; i += 1) {
        const [x, y, z] = POINTS[i];
        const x1 = x * cy - z * sy;
        const z1 = x * sy + z * cy;
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const depth = camera + z2;
        px[i] = width / 2 + (x1 * f) / depth;
        py[i] = heightPx / 2 - (y2 * f) / depth + heightPx * 0.02;
        pz[i] = z2;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, heightPx);
      const steady = s.progress === 0 || s.progress === 1;

      if (!steady) {
        // During the 1 s segmentation sweep each point has its own colour: per-point path.
        order.sort((a, b) => pz[a] - pz[b]);
        for (let k = 0; k < n; k += 1) {
          const i = order[k];
          const cls = POINTS[i][3];
          const near = Math.max(0, Math.min(1, (pz[i] + 1.6) / 3.2));
          const local = Math.max(0, Math.min(1, (s.progress * 1.5 - height[i] * 0.5) / 1));
          const col = CLASSES[cls].rgb;
          const rr = raw[0] + (col[0] - raw[0]) * local;
          const gg = raw[1] + (col[1] - raw[1]) * local;
          const bb = raw[2] + (col[2] - raw[2]) * local;
          let alpha = 0.4 + near * 0.55;
          if (s.focus !== null && cls !== s.focus) alpha *= 0.14;
          const size = 1.25 + near * 1.6;
          ctx.fillStyle = `rgba(${rr | 0},${gg | 0},${bb | 0},${alpha})`;
          ctx.fillRect(px[i] - size / 2, py[i] - size / 2, size, size);
        }
        return;
      }

      const colored = s.progress === 1;
      for (let b = 0; b < buckets.length; b += 1) buckets[b].length = 0;
      for (let i = 0; i < n; i += 1) {
        const near = Math.max(0, Math.min(1, (pz[i] + 1.6) / 3.2));
        const level = Math.min(ALPHA_LEVELS - 1, (near * ALPHA_LEVELS) | 0);
        const cls = POINTS[i][3];
        const colorIndex = colored ? cls + 1 : 0;
        buckets[colorIndex * ALPHA_LEVELS + level].push(i);
      }
      for (let level = 0; level < ALPHA_LEVELS; level += 1) {
        const near = (level + 0.5) / ALPHA_LEVELS;
        const size = 1.25 + near * 1.6;
        for (let c = 0; c <= CLASSES.length; c += 1) {
          const list = buckets[c * ALPHA_LEVELS + level];
          if (!list.length) continue;
          const col = c === 0 ? raw : CLASSES[c - 1].rgb;
          let alpha = 0.4 + near * 0.55;
          if (colored && s.focus !== null && c - 1 !== s.focus) alpha *= 0.14;
          ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${alpha.toFixed(3)})`;
          ctx.beginPath();
          for (let k = 0; k < list.length; k += 1) {
            const i = list[k];
            ctx.rect(px[i] - size / 2, py[i] - size / 2, size, size);
          }
          ctx.fill();
        }
      }
    };

    const start = () => {
      if (!frame && visible) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };
    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
            if (visible) start();
          })
        : null;
    io?.observe(canvas);
    const onVisibility = () => !document.hidden && start();
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      cancelAnimationFrame(frame);
      ro?.disconnect();
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const onPointerDown = (e) => {
    state.current.drag = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setTouched(true);
  };
  const onPointerMove = (e) => {
    const s = state.current;
    if (!s.drag) return;
    s.rotY += (e.clientX - s.drag.x) * 0.009;
    s.rotX = Math.max(-0.15, Math.min(1.1, s.rotX + (e.clientY - s.drag.y) * 0.006));
    s.drag = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = () => {
    state.current.drag = null;
  };
  const onKeyDown = (e) => {
    const s = state.current;
    if (e.key === "ArrowLeft") s.rotY -= 0.15;
    else if (e.key === "ArrowRight") s.rotY += 0.15;
    else if (e.key === "ArrowUp") s.rotX = Math.max(-0.15, s.rotX - 0.1);
    else if (e.key === "ArrowDown") s.rotX = Math.min(1.1, s.rotX + 0.1);
    else return;
    e.preventDefault();
    setTouched(true);
  };

  return (
    <figure className="relative m-0 w-full overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.04] shadow-[0_40px_100px_rgba(199,112,240,0.25)]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-brand-muted">
        <span>{fr ? "Nuage de points · démo" : "Point cloud · demo"}</span>
        <span>{POINTS.length.toLocaleString(fr ? "fr-FR" : "en-GB")} pts</span>
      </div>
      <div className="relative aspect-[1/0.86]">
        <canvas
          ref={canvasRef}
          tabIndex={0}
          role="img"
          aria-label={
            fr
              ? "Nuage de points 3D d’une maison, que l’on peut faire pivoter avec la souris ou les flèches du clavier"
              : "3D point cloud of a house that can be rotated with the mouse or arrow keys"
          }
          className="block h-full w-full cursor-grab touch-pan-y outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/60 active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
        />
        {!touched && (
          <span
            className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-brand-bg/80 px-3 py-1 text-xs text-brand-text/80"
            aria-hidden="true"
          >
            {fr ? "↔ glissez pour tourner" : "↔ drag to rotate"}
          </span>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-white/10 px-4 py-3">
        <div className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1" role="group" aria-label={fr ? "Mode d’affichage" : "Display mode"}>
          {[
            [false, fr ? "Brut" : "Raw"],
            [true, fr ? "Segmenté" : "Segmented"],
          ].map(([value, label]) => (
            <button
              key={label}
              type="button"
              aria-pressed={segmented === value}
              onClick={() => {
                setSegmented(value);
                if (!value) setFocus(null);
              }}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                segmented === value ? "bg-gradient-to-r from-brand-accent to-brand-accentSoft text-brand-bg" : "text-brand-muted hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1" aria-label={fr ? "Classes" : "Classes"}>
          {CLASSES.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={focus === c.id}
              disabled={!segmented}
              onClick={() => setFocus(focus === c.id ? null : c.id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition disabled:cursor-default disabled:opacity-40 ${
                focus === c.id ? "border-white/30 text-white" : "border-transparent text-brand-muted enabled:hover:border-white/15 enabled:hover:text-white"
              }`}
            >
              <i className="h-2 w-2 rounded-full" style={{ background: `rgb(${c.rgb.join(",")})` }} aria-hidden="true" />
              {c[language] || c.en}
            </button>
          ))}
        </div>
      </div>
      <figcaption className="border-t border-white/10 px-5 py-3 text-xs leading-relaxed text-brand-muted">
        {fr
          ? "Une maison synthétique, comme celles que j’ai générées avec Blender pendant mon stage au LE2I pour entraîner PointNet++. Passez en « Segmenté », puis cliquez sur une classe."
          : "A synthetic house, like the ones I generated with Blender during my LE2I internship to train PointNet++. Switch to “Segmented”, then click a class."}
      </figcaption>
    </figure>
  );
}
