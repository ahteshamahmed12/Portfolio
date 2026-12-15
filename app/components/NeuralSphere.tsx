"use client";

import { useEffect, useRef } from "react";

/* Real-time 3D "neural network" globe drawn on a 2D canvas.
   - Nodes sit on a Fibonacci sphere; each links to its nearest neighbours.
   - Two tilted orbit rings and a faint inner core add depth.
   - Signal pulses travel along random edges like activations.
   - The globe rotates on its own and leans toward the cursor.
   Colour follows the theme (reads --ink), pauses off-screen and when the
   tab is hidden, and renders a single still frame under reduced motion. */

interface Vec {
  x: number;
  y: number;
  z: number;
}

interface Pulse {
  edge: number;
  t: number;
  speed: number;
}

const NODE_COUNT = 140;
const NEIGHBOURS = 3;
const RING_POINTS = 90;

function fibonacciSphere(n: number): Vec[] {
  const points: Vec[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    points.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
  }
  return points;
}

function buildEdges(points: Vec[]): [number, number][] {
  const seen = new Set<string>();
  const edges: [number, number][] = [];
  points.forEach((p, i) => {
    const nearest = points
      .map((q, j) => ({ j, d: (p.x - q.x) ** 2 + (p.y - q.y) ** 2 + (p.z - q.z) ** 2 }))
      .filter(({ j }) => j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, NEIGHBOURS);
    for (const { j } of nearest) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!seen.has(key)) {
        seen.add(key);
        edges.push([i, j]);
      }
    }
  });
  return edges;
}

function rotate(p: Vec, ax: number, ay: number): Vec {
  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;
  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;
  return { x: x1, y: y2, z: z2 };
}

function ring(count: number, radius: number, tiltX: number, tiltZ: number): Vec[] {
  const out: Vec[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    let p: Vec = { x: Math.cos(a) * radius, y: 0, z: Math.sin(a) * radius };
    // tilt around X then Z
    p = { x: p.x, y: p.y * Math.cos(tiltX) - p.z * Math.sin(tiltX), z: p.y * Math.sin(tiltX) + p.z * Math.cos(tiltX) };
    p = { x: p.x * Math.cos(tiltZ) - p.y * Math.sin(tiltZ), y: p.x * Math.sin(tiltZ) + p.y * Math.cos(tiltZ), z: p.z };
    out.push(p);
  }
  return out;
}

const NeuralSphere = ({ className = "" }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = fibonacciSphere(NODE_COUNT);
    const edges = buildEdges(nodes);
    const core = fibonacciSphere(40).map((p) => ({ x: p.x * 0.45, y: p.y * 0.45, z: p.z * 0.45 }));
    const rings = [ring(RING_POINTS, 1.32, 1.15, 0.35), ring(RING_POINTS, 1.5, 1.35, -0.55)];
    const pulses: Pulse[] = [];

    let rgb = "255,255,255";
    const readColour = () => {
      const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim();
      const hex = ink.replace("#", "");
      if (hex.length === 6) {
        rgb = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(",");
      }
    };
    readColour();
    const themeObserver = new MutationObserver(() => {
      readColour();
      if (reduced) draw(0);
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(0);
    };

    // Cursor lean (eased toward the target every frame).
    const lean = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (event: PointerEvent) => {
      lean.tx = (event.clientX / window.innerWidth - 0.5) * 0.6;
      lean.ty = (event.clientY / window.innerHeight - 0.5) * 0.4;
    };

    let spin = 0.6;

    function draw(dt: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const radius = Math.min(width, height) * 0.33;
      const cx = width / 2;
      const cy = height / 2;
      const camera = 3.2;

      spin += dt * 0.00012;
      lean.x += (lean.tx - lean.x) * 0.05;
      lean.y += (lean.ty - lean.y) * 0.05;
      const ay = spin + lean.x;
      const ax = -0.35 + lean.y;

      const project = (p: Vec) => {
        const r = rotate(p, ax, ay);
        const scale = camera / (camera + r.z);
        return { x: cx + r.x * radius * scale, y: cy + r.y * radius * scale, z: r.z, s: scale };
      };
      // depth 0 (back) .. 1 (front)
      const depth = (z: number) => (1 - z) / 2;

      // Soft halo behind the globe.
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius * 1.6);
      halo.addColorStop(0, `rgba(${rgb},0.07)`);
      halo.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      // Orbit rings
      for (const pts of rings) {
        for (const p of pts) {
          const q = project(p);
          const d = depth(q.z);
          ctx.fillStyle = `rgba(${rgb},${0.08 + d * 0.35})`;
          ctx.fillRect(q.x, q.y, 1.2 * q.s, 1.2 * q.s);
        }
      }

      // Inner core
      for (const p of core) {
        const q = project(p);
        ctx.fillStyle = `rgba(${rgb},${0.1 + depth(q.z) * 0.25})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, 0.9 * q.s, 0, Math.PI * 2);
        ctx.fill();
      }

      const projected = nodes.map(project);

      // Edges
      ctx.lineWidth = 0.7;
      for (const [a, b] of edges) {
        const pa = projected[a];
        const pb = projected[b];
        const d = depth((pa.z + pb.z) / 2);
        ctx.strokeStyle = `rgba(${rgb},${0.04 + d * 0.28})`;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      // Nodes
      for (const q of projected) {
        const d = depth(q.z);
        ctx.fillStyle = `rgba(${rgb},${0.2 + d * 0.8})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, (0.8 + d * 1.6) * q.s, 0, Math.PI * 2);
        ctx.fill();
      }

      // Signal pulses
      if (!reduced) {
        if (pulses.length < 14 && Math.random() < 0.12) {
          pulses.push({ edge: Math.floor(Math.random() * edges.length), t: 0, speed: 0.0012 + Math.random() * 0.0015 });
        }
        for (let i = pulses.length - 1; i >= 0; i--) {
          const pulse = pulses[i];
          pulse.t += dt * pulse.speed;
          if (pulse.t >= 1) {
            pulses.splice(i, 1);
            continue;
          }
          const [a, b] = edges[pulse.edge];
          const pa = projected[a];
          const pb = projected[b];
          const x = pa.x + (pb.x - pa.x) * pulse.t;
          const y = pa.y + (pb.y - pa.y) * pulse.t;
          const d = depth(pa.z + (pb.z - pa.z) * pulse.t);
          const glow = ctx.createRadialGradient(x, y, 0, x, y, 7);
          glow.addColorStop(0, `rgba(${rgb},${0.35 + d * 0.65})`);
          glow.addColorStop(1, `rgba(${rgb},0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(x, y, 7, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    if (reduced) {
      draw(0);
      return () => {
        resizeObserver.disconnect();
        themeObserver.disconnect();
      };
    }

    let frame = 0;
    let last = performance.now();
    let visible = true;
    const loop = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      draw(dt);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (frame || !visible || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onPointer, { passive: true });
    start();

    return () => {
      stop();
      io.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block h-full w-full ${className}`} />;
};

export default NeuralSphere;
