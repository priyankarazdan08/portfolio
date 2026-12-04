"use client";

import { useEffect, useRef } from "react";

/**
 * A ripple simulation drawn on a canvas behind the contact section.
 * Moving the pointer leaves ripples; pressing makes a splash.
 */
export default function WaterRibbon({ id, children }: { id?: string; children: React.ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const cv = canvasRef.current;
    if (!wrap || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0;
    let b1 = new Int16Array(0), b2 = new Int16Array(0);
    let tex = new Uint8ClampedArray(0);
    let out: ImageData | null = null;
    let raf = 0;

    const band = getComputedStyle(wrap).getPropertyValue("--band").trim() || "#12384a";

    const makeTexture = (w: number, h: number) => {
      const c = document.createElement("canvas");
      c.width = w; c.height = h;
      const g = c.getContext("2d")!;
      g.fillStyle = band; g.fillRect(0, 0, w, h);
      const lg = g.createLinearGradient(0, 0, w, h);
      lg.addColorStop(0, "rgba(255,255,255,0.10)"); lg.addColorStop(1, "rgba(0,0,0,0.12)");
      g.fillStyle = lg; g.fillRect(0, 0, w, h);
      g.strokeStyle = "rgba(255,255,255,0.07)"; g.lineWidth = 2;
      for (let x = -h; x < w; x += 14) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + h, h); g.stroke(); }
      for (let k = 0; k < 14; k++) {
        g.fillStyle = `rgba(255,255,255,${0.03 + (k % 3) * 0.015})`;
        g.beginPath(); g.arc((k * 97) % w, (k * 53) % h, 18 + ((k * 13) % 60), 0, Math.PI * 2); g.fill();
      }
      return g.getImageData(0, 0, w, h).data;
    };

    // Simulate at half resolution for speed; CSS scales it up.
    const setup = () => {
      const w = Math.max(40, Math.ceil(wrap.clientWidth / 2));
      const h = Math.max(40, Math.ceil(wrap.clientHeight / 2));
      if (w === W && h === H) return;
      W = w; H = h; cv.width = w; cv.height = h;
      b1 = new Int16Array(w * h); b2 = new Int16Array(w * h);
      out = ctx.createImageData(w, h);
      tex = makeTexture(w, h);
      if (reduced) ctx.putImageData(new ImageData(new Uint8ClampedArray(tex), w, h), 0, 0);
    };

    const drop = (x: number, y: number, r: number, s: number) => {
      x |= 0; y |= 0;
      for (let dy = -r; dy <= r; dy++)
        for (let dx = -r; dx <= r; dx++) {
          const X = x + dx, Y = y + dy;
          if (dx * dx + dy * dy <= r * r && X > 0 && Y > 0 && X < W - 1 && Y < H - 1) b1[Y * W + X] += s;
        }
    };

    const step = () => {
      const w = W, h = H;
      const a = b1, b = b2;
      for (let y = 1; y < h - 1; y++) {
        let i = y * w + 1;
        for (let x = 1; x < w - 1; x++, i++) {
          let v = ((a[i - 1] + a[i + 1] + a[i - w] + a[i + w]) >> 1) - b[i];
          v -= v >> 5;
          b[i] = v;
        }
      }
      b1 = b; b2 = a;
      const d = b1, o = out!.data, t = tex;
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          const xo = x > 0 && x < w - 1 ? d[i - 1] - d[i + 1] : 0;
          const yo = y > 0 && y < h - 1 ? d[i - w] - d[i + w] : 0;
          let sx = x + (xo >> 3), sy = y + (yo >> 3);
          sx = sx < 0 ? 0 : sx >= w ? w - 1 : sx;
          sy = sy < 0 ? 0 : sy >= h ? h - 1 : sy;
          const j = (sy * w + sx) * 4, k = i * 4, sh = (xo + yo) >> 2;
          o[k] = t[j] + sh; o[k + 1] = t[j + 1] + sh; o[k + 2] = t[j + 2] + sh; o[k + 3] = 255;
        }
      ctx.putImageData(out!, 0, 0);
    };

    setup();
    const ro = new ResizeObserver(setup);
    ro.observe(wrap);
    if (reduced) return () => ro.disconnect();

    // Only animate while the section is on screen.
    let visible = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        const loop = () => { step(); raf = requestAnimationFrame(loop); };
        loop();
      }
    });
    io.observe(wrap);

    const drip = setInterval(() => { if (visible) drop(Math.random() * W, Math.random() * H, 3, 300); }, 1800);
    const pt = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      return [((e.clientX - r.left) * W) / r.width, ((e.clientY - r.top) * H) / r.height] as const;
    };
    const onMove = (e: PointerEvent) => { const [x, y] = pt(e); drop(x, y, 3, 220); };
    const onDown = (e: PointerEvent) => { const [x, y] = pt(e); drop(x, y, 9, 1100); };
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerdown", onDown);

    return () => {
      cancelAnimationFrame(raf); clearInterval(drip); ro.disconnect(); io.disconnect();
      wrap.removeEventListener("pointermove", onMove); wrap.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <div ref={wrapRef} id={id} className="water">
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="water__content">{children}</div>
    </div>
  );
}
