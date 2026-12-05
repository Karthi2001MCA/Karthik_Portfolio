"use client";

import { useEffect, useRef } from "react";

type Ember = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  hot: boolean;
  phase: number;
};

/**
 * Cinematic obsidian + crimson/amber ember atmosphere.
 * Replaces the light particle field with drifting embers, volumetric crimson
 * core glow, pointer parallax, and a subtle film-grain overlay.
 */
export default function FuturisticBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let tick = 0;
    const pointer = { x: 0.5, y: 0.45, tx: 0.5, ty: 0.45 };

    const embers: Ember[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(55, Math.max(24, Math.floor((width * height) / 28000)));
      embers.length = 0;
      for (let i = 0; i < targetCount; i++) {
        embers.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -(0.18 + Math.random() * 0.55),
          r: 0.8 + Math.random() * 2.1,
          alpha: 0.2 + Math.random() * 0.65,
          hot: Math.random() > 0.35,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = e.clientX / Math.max(1, width);
      pointer.ty = e.clientY / Math.max(1, height);
    };

    const draw = () => {
      tick += 0.016;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Subtle volumetric crimson ember glow following pointer gently
      const gx = width * (0.5 + (pointer.x - 0.5) * 0.16);
      const gy = height * (0.38 + (pointer.y - 0.5) * 0.14);
      const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(width, height) * 0.55);
      grad.addColorStop(0, "rgba(222, 27, 28, 0.14)");
      grad.addColorStop(0.42, "rgba(140, 18, 18, 0.06)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Drifting embers
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        if (!reduceMotion) {
          e.x += e.vx + Math.sin(tick + e.phase) * 0.15;
          e.y += e.vy;
          if (e.y < -12) {
            e.y = height + 12;
            e.x = Math.random() * width;
          }
          if (e.x < -12) e.x = width + 12;
          if (e.x > width + 12) e.x = -12;
        }

        const flicker = 0.72 + 0.28 * Math.sin(tick * 2.3 + e.phase);
        const a = e.alpha * flicker;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = e.hot
          ? `rgba(255, 160, 60, ${a * 0.22})`
          : `rgba(222, 27, 28, ${a * 0.22})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fillStyle = e.hot
          ? `rgba(255, 160, 60, ${a})`
          : `rgba(222, 27, 28, ${a})`;
        ctx.fill();
      }

      // Vignette edges
      const vig = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        Math.min(width, height) * 0.25,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85
      );
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(0,0,0,0.68)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, width, height);

      if (!reduceMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      />
      <div className="film-grain" aria-hidden="true" />
    </>
  );
}
