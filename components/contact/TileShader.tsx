"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** Tile pitch in CSS pixels. */
const CELL = 24;

const VERTEX = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

/**
 * A wall of small square tiles: raised grey frames around dark recessed
 * cells, lit by a few soft glares that drift slowly, plus one that follows
 * the pointer. Edges are kept deliberately soft; CSS blurs the rest.
 */
const FRAGMENT = `
precision highp float;

uniform vec2 u_res;
uniform float u_time;
uniform float u_dpr;
uniform vec2 u_pointer;
uniform float u_pointerOn;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float blob(vec2 p, vec2 c, vec2 r) {
  vec2 d = (p - c) / r;
  return exp(-dot(d, d));
}

/** Brightness of the room light falling on the wall at uv (0..1, y up). */
float glare(vec2 uv) {
  float t = u_time;
  float bandY = 0.5 + 0.025 * sin(t * 0.21);
  float band = exp(-pow((uv.y - bandY) / 0.075, 2.0));
  band *= 0.55 + 0.45 * sin(uv.x * 2.6 + t * 0.23 + 0.8);
  band *= smoothstep(0.0, 0.3, uv.x);

  float top = blob(uv, vec2(0.6 + 0.07 * sin(t * 0.13), 0.86 + 0.04 * cos(t * 0.17)), vec2(0.16, 0.3));
  float left = blob(uv, vec2(0.28 + 0.08 * sin(t * 0.1 + 1.3), 0.46), vec2(0.32, 0.1));
  float right = blob(uv, vec2(0.98, 0.42 + 0.08 * sin(t * 0.08)), vec2(0.12, 0.32));
  float pointer = blob(uv, u_pointer, vec2(0.16, 0.22)) * u_pointerOn;

  return band * 0.85 + top * 0.75 + left * 0.55 + right * 0.55 + pointer * 0.45;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = px / u_res;
  float cell = ${CELL.toFixed(1)} * u_dpr;

  vec2 g = px / cell;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;

  // Rounded-square cell. sd < 0 inside the recess, > 0 on the raised frame.
  float halfSize = 0.37;
  float radius = 0.07;
  vec2 q = abs(f) - vec2(halfSize - radius);
  float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;

  float L = glare(uv) + (hash(id) - 0.5) * 0.05;

  // Bevel: frame faces tilted toward the light (from above) catch more of it.
  vec2 normal = normalize(sign(f) * step(abs(f.yx), abs(f)) + 1e-4);
  float facing = dot(normal, vec2(-0.35, -0.94));
  float bevel = smoothstep(0.0, 0.09, sd) * (1.0 - smoothstep(0.09, 0.16, sd));

  float frame = 0.09 + L * 0.6 + bevel * facing * 0.1 * (0.4 + L);
  float inner = smoothstep(-0.12, 0.0, sd);
  float recess = 0.035 + L * 0.17 - inner * 0.02 + (1.0 - inner) * L * 0.05;

  float edge = smoothstep(-0.03, 0.03, sd);
  float v = mix(recess, frame, edge);

  // Fall-off toward the corners, heavier at the bottom.
  vec2 c = uv - vec2(0.55, 0.55);
  v *= 1.0 - 0.55 * smoothstep(0.25, 0.95, length(c * vec2(0.9, 1.2)));

  vec3 color = vec3(v) * vec3(0.95, 0.97, 1.0);
  gl_FragColor = vec4(pow(color, vec3(0.9)), 1.0);
}
`;

const compile = (gl: WebGLRenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);
  if (!shader) {
    return null;
  }
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

const createProgram = (gl: WebGLRenderingContext) => {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!(vertex && fragment && program)) {
    return null;
  }
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    return null;
  }
  return program;
};

interface TileShaderProps {
  className?: string;
}

/**
 * Animated tile-wall background. Pauses off screen, draws a single still
 * frame for reduced motion, and leaves the CSS fallback showing if WebGL
 * is unavailable.
 */
export default function TileShader({ className }: TileShaderProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", {
      antialias: false,
      premultipliedAlpha: false,
    });
    if (!(canvas && gl)) {
      return;
    }
    const program = createProgram(gl);
    if (!program) {
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const position = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uRes = uniform("u_res");
    const uTime = uniform("u_time");
    const uDpr = uniform("u_dpr");
    const uPointer = uniform("u_pointer");
    const uPointerOn = uniform("u_pointerOn");

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    // A moment into the drift looks better than t = 0.
    const start = performance.now() - 40_000;
    const pointer = { on: 0, onTarget: 0, tx: 0.5, ty: 0.5, x: 0.5, y: 0.5 };
    let frame = 0;
    let visible = false;

    const draw = (now: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      pointer.on += (pointer.onTarget - pointer.on) * 0.05;
      gl.uniform1f(uTime, reduced ? 40 : (now - start) / 1000);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.uniform1f(uPointerOn, pointer.on);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const loop = (now: number) => {
      draw(now);
      frame = visible && !reduced ? requestAnimationFrame(loop) : 0;
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uDpr, ratio);
      draw(performance.now());
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = (event.clientX - rect.left) / rect.width;
      pointer.ty = 1 - (event.clientY - rect.top) / rect.height;
      pointer.onTarget = 1;
    };
    const onLeave = () => {
      pointer.onTarget = 0;
    };
    // Listen on the whole section, since the text sits above the canvas.
    const host = canvas.closest("section") ?? canvas;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (visible && !frame && !reduced) {
        frame = requestAnimationFrame(loop);
      }
    });
    intersectionObserver.observe(canvas);
    resize();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <canvas
      className={cn(
        // Scaled up a touch so the blur never shows a soft edge.
        "absolute inset-0 h-full w-full scale-[1.03] bg-[radial-gradient(ellipse_at_55%_45%,#4a4c50,#111214_70%)] blur-[1.5px]",
        className
      )}
      ref={ref}
    />
  );
}
