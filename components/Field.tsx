"use client";
import { useEffect, useRef } from "react";

type Charge = { x: number; y: number; q: number };

/** Field lines of point charges, traced live. The pointer moves one charge. */
export default function Field() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, frame = 0;
    const probe = { x: 0.68, y: 0.66 }, target = { ...probe };

    function draw() {
      const charges: Charge[] = [
        { x: w * 0.34, y: h * 0.34, q: 1 },
        { x: w * probe.x, y: h * probe.y, q: -1 },
      ];
      ctx.clearRect(0, 0, w, h);
      const lines = 30;
      for (let i = 0; i < lines; i++) {
        const a = (i / lines) * Math.PI * 2 + 0.05;
        let x = charges[0].x + Math.cos(a) * 7, y = charges[0].y + Math.sin(a) * 7;
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (let s = 0; s < 700; s++) {
          let ex = 0, ey = 0;
          for (const c of charges) {
            const dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy || 1, r = Math.sqrt(r2);
            ex += (c.q * dx) / (r2 * r);
            ey += (c.q * dy) / (r2 * r);
          }
          const m = Math.hypot(ex, ey) || 1;
          x += (ex / m) * 4;
          y += (ey / m) * 4;
          ctx.lineTo(x, y);
          if (Math.hypot(x - charges[1].x, y - charges[1].y) < 7 || x < -w || x > 2 * w || y < -h || y > 2 * h) break;
        }
        ctx.strokeStyle = i % 5 === 0 ? "rgba(89,107,83,0.95)" : "rgba(48,50,54,0.3)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      for (const c of charges) {
        ctx.beginPath();
        ctx.arc(c.x, c.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = c.q > 0 ? "#303236" : "#F5F2EB";
        ctx.fill();
        ctx.strokeStyle = c.q > 0 ? "#303236" : "#8A6A43";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

    function tick() {
      probe.x += (target.x - probe.x) * 0.12;
      probe.y += (target.y - probe.y) * 0.12;
      draw();
      frame = Math.abs(target.x - probe.x) + Math.abs(target.y - probe.y) > 0.001 ? requestAnimationFrame(tick) : 0;
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function move(e: PointerEvent) {
      const box = canvas.getBoundingClientRect();
      target.x = (e.clientX - box.left) / box.width;
      target.y = (e.clientY - box.top) / box.height;
      if (still) { Object.assign(probe, target); draw(); }
      else if (!frame) frame = requestAnimationFrame(tick);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", move);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", move);
    };
  }, []);

  return (
    <figure className="field">
      <canvas ref={ref} role="img" aria-label="Field lines between two opposite charges, computed in your browser." />
      <figcaption>Field lines between two charges, computed live. Move across the drawing to shift one.</figcaption>
    </figure>
  );
}
