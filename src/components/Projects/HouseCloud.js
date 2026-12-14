import React, { useEffect, useRef } from "react";
import { isScrolling } from "../../utils/scrollIdle";

/*
 * The demo of the point-cloud project, drawn in the page: a synthetic house sampled as a lidar-like
 * point cloud turns on a dark plate, takes the colours of its parts from the ground up, holds them,
 * then lets them go, and starts again. The houses of my LE2I internship were generated with
 * Blender, with a label on every point; this one is drawn from the same parts in a few lines, and
 * its colours are the labels it was built with.
 *
 * It plays over the project's picture like a recorded clip (see useClip in ui.js), which fetches
 * this file the first time the demo plays. `seconds` is the length of one round, `onShown` is
 * called once the first image is on the canvas.
 */

/* Ground, walls, roof, door, windows. These colours exist only on this plate. */
const CLASSES = [
  [118, 152, 186],
  [255, 216, 77],
  [255, 132, 96],
  [244, 120, 190],
  [94, 234, 212],
];
/* Unlabelled points: near white on Prussian blue, like a cyanotype print. */
const RAW = [226, 238, 248];

/* Small deterministic PRNG so the cloud is the same on every visit. */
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

/** A gable house sampled as points: [x, y, z, class]. */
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

/* How labelled the cloud is at a moment of the round (0 raw, 1 labelled): raw, labelled from the
   ground up, held, unlabelled from the top down, raw again. */
function labelling(phase) {
  if (phase < 0.12) return 0;
  if (phase < 0.3) return (phase - 0.12) / 0.18;
  if (phase < 0.78) return 1;
  if (phase < 0.92) return 1 - (phase - 0.78) / 0.14;
  return 0;
}

export default function HouseCloud({ seconds = 8, onShown, className = "", ...rest }) {
  const canvasRef = useRef(null);
  const shownRef = useRef(onShown);
  shownRef.current = onShown;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext?.("2d");
    if (!canvas || !ctx) return undefined;
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const n = POINTS.length;
    const px = new Float32Array(n);
    const py = new Float32Array(n);
    const pz = new Float32Array(n);
    const order = new Uint16Array(n).map((_, i) => i);
    const height = POINTS.map((p) => (p[1] + 0.62) / 1.4);
    let width = 0;
    let tall = 0;
    let dpr = 1;
    let frame = 0;
    let painted = false;
    const began = performance.now();
    let rotY = 0.7;
    let last = began;
    let lastPaint = 0;
    const rotX = 0.32;
    const ALPHA_LEVELS = 8;
    const buckets = Array.from({ length: (CLASSES.length + 1) * ALPHA_LEVELS }, () => []);

    // The size of the frame, not of its picture while it is zoomed under the pointer.
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      tall = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(tall * dpr);
    };
    resize();

    const paint = (progress) => {
      const cy = Math.cos(rotY);
      const sy = Math.sin(rotY);
      const cx = Math.cos(rotX);
      const sx = Math.sin(rotX);
      const f = Math.min(width, tall) * 1.42;
      const camera = 3.6;
      // Points keep their size against the house: small in a thumbnail, larger when the frame is.
      const scale = Math.max(0.55, Math.min(1, Math.min(width, tall) / 420));
      for (let i = 0; i < n; i += 1) {
        const [x, y, z] = POINTS[i];
        const x1 = x * cy - z * sy;
        const z1 = x * sy + z * cy;
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const depth = camera + z2;
        px[i] = width / 2 + (x1 * f) / depth;
        py[i] = tall / 2 - (y2 * f) / depth + tall * 0.05;
        pz[i] = z2;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, tall);

      if (progress > 0 && progress < 1) {
        // While the labels rise or fall each point has its own colour: one point at a time.
        order.sort((a, b) => pz[a] - pz[b]);
        for (let k = 0; k < n; k += 1) {
          const i = order[k];
          const near = Math.max(0, Math.min(1, (pz[i] + 1.6) / 3.2));
          const local = Math.max(0, Math.min(1, progress * 1.5 - height[i] * 0.5));
          const col = CLASSES[POINTS[i][3]];
          const size = (1.25 + near * 1.6) * scale;
          ctx.fillStyle = `rgba(${(RAW[0] + (col[0] - RAW[0]) * local) | 0},${(RAW[1] + (col[1] - RAW[1]) * local) | 0},${(RAW[2] + (col[2] - RAW[2]) * local) | 0},${0.4 + near * 0.55})`;
          ctx.fillRect(px[i] - size / 2, py[i] - size / 2, size, size);
        }
        return;
      }
      // Otherwise points are drawn in (colour × nearness) batches, the faint ones first.
      const colored = progress === 1;
      for (let b = 0; b < buckets.length; b += 1) buckets[b].length = 0;
      for (let i = 0; i < n; i += 1) {
        const near = Math.max(0, Math.min(1, (pz[i] + 1.6) / 3.2));
        const level = Math.min(ALPHA_LEVELS - 1, (near * ALPHA_LEVELS) | 0);
        buckets[(colored ? POINTS[i][3] + 1 : 0) * ALPHA_LEVELS + level].push(i);
      }
      for (let level = 0; level < ALPHA_LEVELS; level += 1) {
        const near = (level + 0.5) / ALPHA_LEVELS;
        const size = (1.25 + near * 1.6) * scale;
        for (let c = 0; c <= CLASSES.length; c += 1) {
          const list = buckets[c * ALPHA_LEVELS + level];
          if (!list.length) continue;
          const col = c === 0 ? RAW : CLASSES[c - 1];
          ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${(0.4 + near * 0.55).toFixed(3)})`;
          ctx.beginPath();
          for (let k = 0; k < list.length; k += 1) {
            const i = list[k];
            ctx.rect(px[i] - size / 2, py[i] - size / 2, size, size);
          }
          ctx.fill();
        }
      }
    };

    const shown = () => {
      if (painted) return;
      painted = true;
      shownRef.current?.();
    };

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            resize();
            if (still) paint(1);
          })
        : null;
    ro?.observe(canvas);

    // Less motion: the labelled house, still.
    if (still) {
      paint(1);
      shown();
      return () => ro?.disconnect();
    }

    const draw = (now) => {
      frame = requestAnimationFrame(draw);
      // 30 images a second at most, none while the page scrolls.
      if (isScrolling() || now - lastPaint < 1000 / 30) {
        last = now;
        return;
      }
      lastPaint = now;
      rotY += Math.min(0.05, (now - last) / 1000) * 0.4;
      last = now;
      paint(labelling(((now - began) / 1000 / seconds) % 1));
      shown();
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      ro?.disconnect();
    };
  }, [seconds]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" {...rest} />;
}
