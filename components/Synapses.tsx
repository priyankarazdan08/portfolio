"use client";

import { useEffect, useRef } from "react";

/**
 * Drifting neurons joined by faint synapses. Signals pulse along the links,
 * and the network parts around the cursor. Fills its parent (position: relative).
 */
export default function Synapses() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const host = cv?.parentElement;
    if (!cv || !host) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const css = getComputedStyle(host);
    const ink = css.getPropertyValue("--text").trim() || "#12222b";
    const accent = css.getPropertyValue("--accent").trim() || "#c04b2e";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    type Node = { x: number; y: number; vx: number; vy: number; r: number };
    type Pulse = { a: number; b: number; t: number };
    let W = 0, H = 0, dpr = 1;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    const mouse = { x: -9999, y: -9999 };
    const LINK = 150, REPEL = 150;
    let raf = 0;

    const setup = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = host.clientWidth; H = host.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, Math.max(30, (W * H) / 11000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: 1.6 + Math.random() * 1.8,
      }));
      pulses = [];
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      // links
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.globalAlpha = (1 - d / LINK) * 0.22;
            ctx.strokeStyle = ink;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      // signals travelling along links
      ctx.fillStyle = accent;
      for (const p of pulses) {
        const a = nodes[p.a], b = nodes[p.b];
        const x = a.x + (b.x - a.x) * p.t, y = a.y + (b.y - a.y) * p.t;
        ctx.globalAlpha = Math.sin(p.t * Math.PI) * 0.9;
        ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill();
      }
      // neurons
      for (const n of nodes) {
        ctx.globalAlpha = 0.45;
        ctx.fillStyle = ink;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const step = () => {
      for (const n of nodes) {
        const dx = n.x - mouse.x, dy = n.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < REPEL && d > 0.1) {
          const f = (1 - d / REPEL) * 1.4;
          n.vx += (dx / d) * f; n.vy += (dy / d) * f;
        }
        n.vx *= 0.94; n.vy *= 0.94;
        // keep a gentle drift
        if (Math.abs(n.vx) < 0.05) n.vx += (Math.random() - 0.5) * 0.06;
        if (Math.abs(n.vy) < 0.05) n.vy += (Math.random() - 0.5) * 0.06;
        n.x += n.vx; n.y += n.vy;
        if (n.x < -20) n.x = W + 20; else if (n.x > W + 20) n.x = -20;
        if (n.y < -20) n.y = H + 20; else if (n.y > H + 20) n.y = -20;
      }
      // fire a new signal now and then
      if (pulses.length < 14 && Math.random() < 0.12) {
        const a = Math.floor(Math.random() * nodes.length);
        let best = -1, bestD = LINK;
        for (let j = 0; j < nodes.length; j++) {
          if (j === a) continue;
          const d = Math.hypot(nodes[a].x - nodes[j].x, nodes[a].y - nodes[j].y);
          if (d < bestD && Math.random() < 0.5) { best = j; bestD = d; }
        }
        if (best >= 0) pulses.push({ a, b: best, t: 0 });
      }
      pulses = pulses.filter((p) => (p.t += 0.018) < 1);
      draw();
    };

    setup();
    draw();
    const ro = new ResizeObserver(() => { setup(); draw(); });
    ro.observe(host);
    if (reduced) return () => ro.disconnect();

    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) {
        const loop = () => { step(); raf = requestAnimationFrame(loop); };
        loop();
      }
    });
    io.observe(host);

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="synapses" aria-hidden="true" />;
}
