"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** Cells across and down. Each cell is drawn as a 3x3 block of pixels. */
const COLS = 44;
const ROWS = 44;
const SUB = 3;

/** Seeded sine-hash random numbers, so every stamp is stable across renders. */
const createRandom = (seed: number) => {
  let step = 0;
  return () => {
    step += 1;
    const x = Math.sin(seed * 12.9898 + step * 78.233) * 43_758.5453;
    return x - Math.floor(x);
  };
};

const createNoise = (random: () => number) => {
  const size = 64;
  const grid = Array.from({ length: size * size }, random);
  const at = (x: number, y: number) =>
    grid[(((y % size) + size) % size) * size + (((x % size) + size) % size)];
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const value = (x: number, y: number) => {
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const sx = smooth(x - x0);
    const sy = smooth(y - y0);
    const top = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * sx;
    const bottom = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * sx;
    return top + (bottom - top) * sy;
  };
  return (x: number, y: number) =>
    value(x, y) * 0.6 +
    value(x * 2.1, y * 2.1) * 0.3 +
    value(x * 4.3, y * 4.3) * 0.1;
};

/** 0 = paper, 1 = sparse crosses, 2 = light tint, 3 = checker, 4 = solid. */
type Level = 0 | 1 | 2 | 3 | 4;

/**
 * A small halftone "landscape": tinted sky, one dense subject on the
 * horizon, and a mostly empty foreground, like a printed stamp vignette.
 */
const buildScene = (seed: number): Level[] => {
  const random = createRandom(seed);
  const noise = createNoise(random);
  const horizon = 0.5 + random() * 0.14;
  const centerX = 0.32 + random() * 0.36;
  const radiusX = 0.26 + random() * 0.12;
  const radiusY = 0.12 + random() * 0.08;
  const centerY = horizon - radiusY * 0.55;

  const levels: Level[] = [];
  for (let row = 0; row < ROWS; row += 1) {
    for (let col = 0; col < COLS; col += 1) {
      const u = col / COLS;
      const v = row / ROWS;
      const n = noise(u * 7, v * 7);
      const dx = (u - centerX) / radiusX;
      const dy = (v - centerY) / radiusY;
      const dome = dx * dx + dy * dy + (n - 0.5) * 0.9;

      let level: Level = 0;
      if (v < horizon && dome < 1) {
        level = 4;
      } else if (v < horizon && dome < 1.35) {
        level = 3;
      } else if (v < horizon) {
        if (n > 0.62) {
          level = 0;
        } else if (n > 0.52) {
          level = 1;
        } else {
          level = v < horizon * 0.35 ? 2 : 3;
        }
      } else if (Math.abs(u - centerX) < radiusX * 0.7 && v < horizon + 0.05) {
        level = 3;
      } else if (n > 0.64) {
        level = 2;
      } else if (n > 0.55) {
        level = 1;
      }
      levels.push(level);
    }
  }
  return levels;
};

const CROSS = [
  [0, 0],
  [2, 0],
  [1, 1],
  [0, 2],
  [2, 2],
] as const;

/** Snaps a grid line to a whole device pixel so every block has crisp edges. */
const snap = (value: number) => Math.round(value);

const paint = (canvas: HTMLCanvasElement, seed: number, ink: string) => {
  const context = canvas.getContext("2d");
  if (!context) {
    return;
  }
  // Draw at the element's real size in device pixels: no scaling, no blur.
  const ratio = window.devicePixelRatio || 1;
  const size = Math.max(1, Math.round(canvas.clientWidth * ratio));
  if (canvas.width !== size || canvas.height !== size) {
    canvas.width = size;
    canvas.height = size;
  }
  context.clearRect(0, 0, size, size);
  const unit = size / (COLS * SUB);
  const dot = (px: number, py: number, w = 1, h = 1) => {
    const x0 = snap(px * unit);
    const y0 = snap(py * unit);
    context.fillRect(
      x0,
      y0,
      snap((px + w) * unit) - x0,
      snap((py + h) * unit) - y0
    );
  };

  context.fillStyle = ink;
  buildScene(seed).forEach((level, index) => {
    const x = (index % COLS) * SUB;
    const y = Math.floor(index / COLS) * SUB;
    if (level === 0) {
      return;
    }
    if (level === 4) {
      context.globalAlpha = 1;
      dot(x, y, SUB, SUB);
      return;
    }
    if (level === 1) {
      context.globalAlpha = 0.4;
      for (const [px, py] of CROSS) {
        dot(x + px, y + py);
      }
      return;
    }
    context.globalAlpha = 0.3;
    dot(x, y, SUB, SUB);
    if (level === 3) {
      context.globalAlpha = 0.85;
      for (let py = 0; py < SUB; py += 1) {
        for (let px = (py + index) % 2; px < SUB; px += 2) {
          dot(x + px, y + py);
        }
      }
    }
  });
  context.globalAlpha = 1;
};

interface StampArtProps {
  className?: string;
  ink: string;
  /** Text alternative for the artwork. */
  label?: string;
  seed: number;
}

/** Pixel-halftone vignette, redrawn at device resolution whenever it resizes. */
export default function StampArt({
  className,
  ink,
  label = "Halftone artwork",
  seed,
}: StampArtProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) {
      return;
    }
    let frame = 0;
    const redraw = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => paint(canvas, seed, ink));
    };
    redraw();
    const observer = new ResizeObserver(redraw);
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [seed, ink]);

  return (
    <canvas
      aria-label={label}
      className={cn(
        "block aspect-square h-auto w-full bg-[color-mix(in_srgb,var(--ink)_7%,var(--stamp-ground))]",
        className
      )}
      ref={ref}
      role="img"
    />
  );
}
