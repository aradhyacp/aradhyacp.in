/** biome-ignore-all lint/suspicious/noBitwiseOperators: half-resolution mist lookups and Bayer indexing use integer bit ops */
"use client";

import { useEffect, useRef } from "react";
import {
  BAYER,
  clamp,
  ditherIndex,
  easeOut,
  elevation,
  fbm,
  hash,
  hexToRgb,
  noise,
  packPixel,
  ridgeline,
  smoothstep,
} from "@/components/footer/ridgeline";
import { cn } from "@/lib/utils";

interface RidgelineSceneProps {
  className?: string;
  /** Thickness of the drifting mist, 0–1. */
  mist?: number;
  /** Size of one dither pixel in CSS px. */
  pixel?: number;
  /** Radius, in CSS px, of the clearing the pointer makes in the mist. */
  radius?: number;
  /** How many ridges recede into the mist. */
  ridges?: number;
  seed?: number;
  /** Dither tones from paper (first) to deepest ridge (last). */
  tones: readonly string[];
}

const FALLBACK_RGB: [number, number, number] = [128, 128, 128];
/** How long the back-to-front reveal runs, in ms. */
const REVEAL_MS = 3400;

/**
 * A range of mountains printed in ordered dither. Ridges develop back to
 * front when scrolled into view; mist keeps drifting afterwards. The
 * pointer parts the mist, tilts the ridges and reads off the altitude of
 * the crest beneath it. Clicking sends a gust through the mist.
 */
export default function RidgelineScene({
  className,
  mist = 0.8,
  pixel = 2,
  radius = 130,
  ridges = 6,
  seed = 7,
  tones,
}: RidgelineSceneProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const altRef = useRef<HTMLDivElement>(null);
  const altTextRef = useRef<HTMLSpanElement>(null);
  // When the reveal began. Kept across theme changes so it never replays.
  const revealAt = useRef<number | null>(null);
  const toneKey = tones.join(",");

  useEffect(() => {
    const scene = sceneRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!(scene && canvas && context)) {
      return;
    }

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const palette = new Uint32Array(
      toneKey
        .split(",")
        .map((tone) => packPixel(hexToRgb(tone) ?? FALLBACK_RGB))
    );
    const nTones = palette.length;
    const layers = clamp(Math.round(ridges), 2, 9);

    let p = 2;
    let cols = 1;
    let rows = 1;
    let margin = 2;
    let image: ImageData | null = null;
    let buffer = new Uint32Array(0);
    let tops: Float32Array[] = [];
    let pools: Float32Array[] = [];
    let colTop = new Float32Array(0);
    let colSlope = new Float32Array(0);
    let colPool = new Float32Array(0);
    let fog = new Float32Array(0);
    let fogW = 1;
    let fogH = 1;
    let fadeTo = 1;

    let frame = 0;
    let visible = true;
    let lastDraw = 0;
    let lastTick = performance.now();
    // Pointer in grid cells: target and eased.
    let tx = 0;
    let ty = 0;
    let ex = 0;
    let ey = 0;
    let inside = false;
    let clearing = 0;
    // Parallax in -1..1: target and eased.
    let pt = 0;
    let pe = 0;
    let windV = 0;
    let windX = 0;
    let altShown = false;
    let altLabel = "";

    const layout = () => {
      const rect = scene.getBoundingClientRect();
      p = Math.max(1, Math.round(pixel));
      cols = Math.max(8, Math.ceil(rect.width / p));
      rows = Math.max(8, Math.ceil(rect.height / p));
      canvas.width = cols;
      canvas.height = rows;
      canvas.style.width = `${cols * p}px`;
      canvas.style.height = `${rows * p}px`;
      image = context.createImageData(cols, rows);
      buffer = new Uint32Array(image.data.buffer);
      margin = Math.ceil(cols * 0.045) + 3;
      const ceil = Math.max(rows * 0.17, 92 / p);
      fadeTo = Math.max(rows * 0.3, 128 / p);
      tops = [];
      pools = [];
      for (let i = 0; i < layers; i += 1) {
        const top = ridgeline(cols, rows, i, layers, seed, margin);
        for (let x = 0; x < top.length; x += 1) {
          if (top[x] < ceil) {
            top[x] = ceil - (ceil - top[x]) * 0.2;
          }
        }
        const pool = new Float32Array(top.length);
        for (let x = 0; x < top.length; x += 1) {
          pool[x] =
            0.45 + 1.1 * fbm(((x - margin) / cols) * 4, i * 5.3, seed + 9, 2);
        }
        tops.push(top);
        pools.push(pool);
      }
      colTop = new Float32Array(layers * cols);
      colSlope = new Float32Array(layers * cols);
      colPool = new Float32Array(layers * cols);
      fogW = (cols >> 1) + 2;
      fogH = (rows >> 1) + 2;
      fog = new Float32Array(fogW * fogH);
    };

    const updateAltimeter = (age: number) => {
      const alt = altRef.current;
      const label = altTextRef.current;
      let show = false;
      if (alt && label && inside && age > 1600) {
        const x = clamp(Math.round(ex), 0, cols - 1);
        for (let i = layers - 1; i >= 0; i -= 1) {
          const crest = colTop[i * cols + x];
          if (ey >= crest - 6) {
            show = true;
            alt.style.transform = `translate(${(x * p).toFixed(1)}px,${(crest * p).toFixed(1)}px)`;
            const text = `${elevation(crest, rows, i, layers).toLocaleString("en-US")} m`;
            if (text !== altLabel) {
              altLabel = text;
              label.textContent = text;
            }
            break;
          }
        }
      }
      if (alt && show !== altShown) {
        altShown = show;
        alt.style.opacity = show ? "1" : "0";
      }
    };

    const drawFog = (fogT: number) => {
      const sx = 9 / cols;
      const sy = 4.4 / rows;
      for (let gy = 0; gy < fogH; gy += 1) {
        const ny = gy * sy;
        for (let gx = 0; gx < fogW; gx += 1) {
          const nx = gx * sx + fogT;
          const warp = noise(nx * 0.45 - fogT * 0.6, ny * 0.8, 77) * 0.6;
          const v = fbm(nx + warp, ny + warp * 0.4, 31, 3);
          fog[gy * fogW + gx] = smoothstep(0.3, 0.74, v);
        }
      }
    };

    const draw = (now: number) => {
      if (!image) {
        return;
      }
      const dt = Math.min(64, now - lastTick);
      lastTick = now;
      const age = revealAt.current === null ? -1 : now - revealAt.current;

      const ease = 1 - 0.82 ** (dt / 16.7);
      const slow = 1 - 0.93 ** (dt / 16.7);
      ex += (tx - ex) * ease;
      ey += (ty - ey) * ease;
      clearing += ((inside ? 1 : 0) - clearing) * slow;
      pe += ((reduced ? 0 : pt) - pe) * slow;
      windV *= 0.965 ** (dt / 16.7);
      windX += (windV * dt) / 1000;
      drawFog((reduced ? 0 : (now / 1000) * 0.045) + windX);

      // Each ridge's reveal, back to front, and where its crest sits now.
      const reveal = new Float32Array(layers);
      const depthK = new Float32Array(layers);
      const toneBase = new Float32Array(layers);
      for (let i = 0; i < layers; i += 1) {
        depthK[i] = i / (layers - 1);
        reveal[i] = age < 0 ? 0 : easeOut((age - 380 - i * 170) / 1300);
        toneBase[i] = 0.16 + 0.76 * depthK[i] ** 1.6;
        const fogDepth = rows * (0.08 + 0.42 * depthK[i]);
        const rise = (1 - reveal[i]) * rows * 0.09;
        const shift = Math.round(pe * (0.25 + depthK[i]) * 0.75 * (margin - 3));
        const top = tops[i];
        const last = top.length - 1;
        for (let x = 0; x < cols; x += 1) {
          const at = x + margin + shift;
          colTop[i * cols + x] = top[at] + rise;
          colSlope[i * cols + x] =
            top[Math.min(last, at + 2)] - top[Math.max(0, at - 2)];
          colPool[i * cols + x] = fogDepth * pools[i][at];
        }
      }
      const lift = age < 0 ? 1 : 1 - easeOut((age - 900) / 1800);
      const mistK = clamp(mist, 0, 1);
      const r = Math.max(1, radius / p);
      const r2 = r * r;

      for (let y = 0; y < rows; y += 1) {
        const fade = smoothstep(0, fadeTo, y);
        const fogRow = (y >> 1) * fogW;
        const by = (y & 7) * 8;
        const dyc = (y - ey) * 1.5;
        for (let x = 0; x < cols; x += 1) {
          let layer = -1;
          for (let i = layers - 1; i >= 0; i -= 1) {
            if (y >= colTop[i * cols + x]) {
              layer = i;
              break;
            }
          }
          let tone = 0;
          let mistWeight = 0.3;
          if (layer >= 0) {
            const kk = depthK[layer];
            const index = layer * cols + x;
            const d = y - colTop[index];
            const depth = colPool[index];
            const crest = 1 - smoothstep(0, depth, d) * (0.88 - 0.45 * kk);
            tone = toneBase[layer] * crest;
            const slope = clamp(colSlope[index] * 0.06, -0.2, 0.2);
            tone += slope * (1 - smoothstep(0, depth * 0.5, d));
            tone +=
              (hash(x + Math.round(colTop[index] * 7), d | 0, layer) - 0.5) *
              0.07 *
              kk;
            tone *= reveal[layer];
            mistWeight = 0.95 - 0.5 * kk;
          } else {
            tone = 0.05 * smoothstep(rows * 0.15, rows * 0.6, y);
          }

          let m = fog[fogRow + (x >> 1)] * mistK * mistWeight;
          if (clearing > 0.01) {
            const dx = x - ex;
            const q = (dx * dx + dyc * dyc) / r2;
            if (q < 4) {
              const c = clearing * Math.exp(-q);
              m *= 1 - c * 0.92;
              if (layer >= 0) {
                tone += c * 0.16 * reveal[layer];
              }
            }
          }
          // Just under full tone, so even the deepest slope keeps texture.
          tone = Math.min(tone, 0.93);
          m = Math.min(1, m + lift * 0.55);
          tone = (tone * (1 - m) + 0.09 * m * (1 - lift)) * fade;

          buffer[y * cols + x] =
            palette[ditherIndex(tone, nTones, BAYER[by + (x & 7)])];
        }
      }
      context.putImageData(image, 0, 0);
      updateAltimeter(age);
    };

    const isBusy = (now: number) => {
      const age = revealAt.current === null ? -1 : now - revealAt.current;
      return (
        (age >= 0 && age < REVEAL_MS) ||
        inside ||
        Math.abs(windV) > 0.002 ||
        Math.abs(pt - pe) > 0.001
      );
    };

    const loop = (now: number) => {
      frame = 0;
      if (!visible) {
        return;
      }
      if (revealAt.current === null) {
        frame = requestAnimationFrame(loop);
        return;
      }
      // Full rate while revealing or under the pointer; the idle drift is
      // slow enough to draw every other frame.
      if (isBusy(now) || now - lastDraw > 32) {
        draw(now);
        lastDraw = now;
      }
      const settled =
        reduced && !isBusy(now) && now - (revealAt.current ?? 0) > REVEAL_MS;
      if (!settled) {
        frame = requestAnimationFrame(loop);
      }
    };
    const wake = () => {
      if (!frame && visible) {
        frame = requestAnimationFrame(loop);
      }
    };

    const onMove = (event: PointerEvent) => {
      const rect = scene.getBoundingClientRect();
      pt =
        rect.width > 0 ? ((event.clientX - rect.left) / rect.width) * 2 - 1 : 0;
      const lx = (event.clientX - rect.left) / p;
      const ly = (event.clientY - rect.top) / p;
      const was = inside;
      inside = lx >= 0 && ly >= 0 && lx < cols && ly < rows;
      tx = lx;
      ty = ly;
      if (inside && !was) {
        ex = tx;
        ey = ty;
      }
      wake();
    };
    const onLeave = () => {
      pt = 0;
      inside = false;
      wake();
    };
    const onDown = (event: PointerEvent) => {
      if (reduced || !inside) {
        return;
      }
      if ((event.target as HTMLElement).closest("a,button")) {
        return;
      }
      // A gust blows the mist away from whichever side was clicked.
      windV += tx < cols / 2 ? 1.4 : -1.4;
      wake();
    };

    layout();
    draw(performance.now());
    wake();

    scene.addEventListener("pointermove", onMove);
    scene.addEventListener("pointerleave", onLeave);
    scene.addEventListener("pointerdown", onDown);
    const resizeObserver = new ResizeObserver(() => {
      layout();
      draw(performance.now());
      wake();
    });
    resizeObserver.observe(scene);
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible && revealAt.current === null) {
          revealAt.current = reduced ? -REVEAL_MS * 2 : performance.now();
        }
        if (visible) {
          lastTick = performance.now();
          wake();
        }
      },
      { threshold: 0.15 }
    );
    intersectionObserver.observe(scene);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      scene.removeEventListener("pointermove", onMove);
      scene.removeEventListener("pointerleave", onLeave);
      scene.removeEventListener("pointerdown", onDown);
    };
  }, [toneKey, mist, pixel, radius, ridges, seed]);

  return (
    <div
      aria-hidden="true"
      className={cn("relative overflow-hidden", className)}
      ref={sceneRef}
    >
      <canvas
        className="absolute bottom-0 left-0 block max-w-none [image-rendering:pixelated]"
        ref={canvasRef}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-10 font-medium font-mono text-[10px] text-onsheet tracking-[0.08em] opacity-0 transition-opacity duration-300"
        ref={altRef}
      >
        <b className="absolute bottom-1.5 left-[-0.5px] h-[26px] w-px bg-onsheet/55" />
        <i className="absolute -top-1 -left-1 h-2 w-2 rounded-full bg-sheet shadow-[0_0_0_1.5px_var(--on-sheet)]" />
        <span
          className="absolute bottom-[34px] left-0 -translate-x-1/2 whitespace-nowrap rounded-[5px] bg-sheet/90 px-[7px] pt-[5px] pb-1 shadow-[0_0_0_1px_color-mix(in_srgb,var(--on-sheet)_12%,transparent)] backdrop-blur-sm"
          ref={altTextRef}
        />
      </div>
    </div>
  );
}
