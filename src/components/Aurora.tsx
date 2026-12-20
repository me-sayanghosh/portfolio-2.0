'use client';

import { useEffect, useRef } from 'react';

const VERT = `
attribute vec2 a;
varying vec2 v;
void main() { v = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }
`;

// Three soft banks of colour, bent by slow noise so they roll like cloud, fading out towards the top
const FRAG = `
precision mediump float;
varying vec2 v;
uniform float t;
uniform vec3 left, middle, right;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) { return 0.55 * noise(p) + 0.3 * noise(p * 2.1 + 3.7) + 0.15 * noise(p * 4.3 + 9.1); }

float bank(vec2 p, vec2 centre, vec2 size) { return exp(-2.2 * dot((p - centre) / size, (p - centre) / size)); }

void main() {
  vec2 warp = vec2(fbm(v * 2.4 + vec2(t * 0.55, t * 0.12)), fbm(v * 2.4 + vec2(5.2, -t * 0.45))) - 0.5;
  vec2 p = v + warp * 0.45;
  float a = bank(p, vec2(0.18 + 0.24 * sin(t * 0.8), 0.10), vec2(0.52, 0.6));
  float b = bank(p, vec2(0.52 + 0.34 * sin(t * 0.6 + 2.0), 0.02 + 0.12 * sin(t * 0.9)), vec2(0.42, 0.52));
  float c = bank(p, vec2(0.84 + 0.22 * sin(t * 0.95 + 4.0), 0.14), vec2(0.5, 0.64));
  float total = a + b + c + 0.0001;
  vec3 colour = (left * a + middle * b + right * c) / total;
  float alpha = clamp(total * 1.25, 0.0, 1.0) * (1.0 - smoothstep(0.02, 0.41, v.y + warp.y * 0.12));
  alpha += (hash(v * 640.0) - 0.5) * 0.025 * alpha;
  gl_FragColor = vec4(colour * alpha, alpha);
}
`;

const PALETTE = {
  dark: [[0.37, 0.49, 0.53], [0.48, 0.52, 0.53], [0.29, 0.4, 0.59]],
  light: [[0.56, 0.79, 0.84], [0.83, 0.87, 0.76], [0.66, 0.72, 0.95]],
};

/** The drifting light at the foot of every page. */
export default function Aurora() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext('webgl', { antialias: false });
    if (!canvas || !gl) return;

    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const time = uniform('t');
    const colours = [uniform('left'), uniform('middle'), uniform('right')];

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = false;
    let last = 0;

    const paint = (now: number) => {
      const palette = PALETTE[document.documentElement.classList.contains('dark') ? 'dark' : 'light'];
      colours.forEach((at, i) => gl.uniform3fv(at, palette[i]));
      gl.uniform1f(time, (now / 1000) * 0.4);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    // Thirty frames a second is plenty for something this soft
    const loop = (now: number) => {
      if (now - last > 32) {
        last = now;
        paint(now);
      }
      if (visible && !still.matches) frame = requestAnimationFrame(loop);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      if (!visible) return;
      paint(performance.now());
      if (!still.matches) frame = requestAnimationFrame(loop);
    };

    // A quarter of the pixels looks the same and costs far less
    const size = new ResizeObserver(() => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth / 2));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight / 2));
      gl.viewport(0, 0, canvas.width, canvas.height);
      restart();
    });
    size.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    seen.observe(canvas);
    const theme = new MutationObserver(restart);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    still.addEventListener('change', restart);

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      theme.disconnect();
      still.removeEventListener('change', restart);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[min(50rem,100%)] overflow-hidden md:rounded-b-3xl">
      <canvas ref={ref} className="h-full w-full" />
    </div>
  );
}
