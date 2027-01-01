"use client";

import { useEffect, useRef, useState } from "react";

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  hue: number;
}

export default function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    const frame = requestAnimationFrame(() => setEnabled(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const mouse = { x: -200, y: -200, active: false, hovering: false };
    const comet = { x: -200, y: -200 };
    const particles: TrailParticle[] = [];
    const hues = [28, 34, 40]; // restrained Desert Sun amber tones

    const spawnParticle = (x: number, y: number, count = 2) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.4 + 0.3;
        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 2.6 + 1.2,
          alpha: 0.95,
          hue: hues[Math.floor(Math.random() * hues.length)],
        });
      }
      if (particles.length > 54) {
        particles.splice(0, particles.length - 54);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!mouse.active) {
        comet.x = e.clientX;
        comet.y = e.clientY;
        mouse.active = true;
      }
      spawnParticle(e.clientX, e.clientY, 1);

      const target = e.target as HTMLElement | null;
      mouse.hovering = Boolean(
        target?.closest(
          "a, button, [role='button'], [role='tab'], input, textarea, .holo-card, .ref-item-card"
        )
      );
    };

    const onMouseDown = () => {
      spawnParticle(mouse.x, mouse.y, 12);
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseleave", onMouseLeave);

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (mouse.active) {
        // Smooth comet head interpolation
        comet.x += (mouse.x - comet.x) * 0.28;
        comet.y += (mouse.y - comet.y) * 0.28;

        // Draw shooting-star tail particles
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.alpha *= 0.92;
          p.size *= 0.97;

          if (p.alpha < 0.04) {
            particles.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
          grad.addColorStop(0, `hsla(${p.hue}, 95%, 72%, ${p.alpha})`);
          grad.addColorStop(1, `hsla(${p.hue}, 95%, 60%, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Outer glowing halo ring
        const ringRadius = mouse.hovering ? 17 : 11;
        ctx.save();
        ctx.strokeStyle = mouse.hovering
          ? "rgba(240, 184, 117, 0.82)"
          : "rgba(220, 151, 80, 0.68)";
        ctx.lineWidth = 1.6;
        ctx.shadowBlur = 10;
        ctx.shadowColor = mouse.hovering ? "#F6C98E" : "#DC9750";
        ctx.beginPath();
        ctx.arc(comet.x, comet.y, ringRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Bright star core at exact pointer
        ctx.save();
        const coreGrad = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          10
        );
        coreGrad.addColorStop(0, "rgba(255, 255, 255, 1)");
        coreGrad.addColorStop(0.35, "rgba(240, 184, 117, 0.88)");
        coreGrad.addColorStop(1, "rgba(220, 151, 80, 0)");
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] hidden md:block"
    />
  );
}
