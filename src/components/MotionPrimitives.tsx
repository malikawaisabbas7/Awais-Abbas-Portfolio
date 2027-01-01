"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { easeOutExpo, viewportOnce } from "@/lib/motion";

/**
 * 3D Pointer-Reactive Tilt Card with Specular Cursor Sheen
 * Inspired by interactive 3D card physics, implemented with GPU-composited Framer Motion values.
 */
export function TiltCard({
  children,
  className = "",
  maxTilt = 5,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawMouseX = useMotionValue(50);
  const rawMouseY = useMotionValue(50);
  const rawGlowOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });
  const glowOpacity = useSpring(rawGlowOpacity, { stiffness: 220, damping: 25 });

  const sheenBackground = useMotionTemplate`radial-gradient(360px circle at ${rawMouseX}% ${rawMouseY}%, rgba(220, 151, 80, 0.13), rgba(240, 184, 117, 0.055) 45%, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawMouseX.set(px * 100);
    rawMouseY.set(py * 100);
    rawRotateX.set((0.5 - py) * (maxTilt * 2));
    rawRotateY.set((px - 0.5) * (maxTilt * 2));
    rawGlowOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawGlowOpacity.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative h-full ${className}`}
      >
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBackground, opacity: glowOpacity }}
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
        />
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Staggered Tile Overlay Reveal for the Hero Portrait
 * Inspired by alpaycelik.dev's portrait-tile dissolve effect.
 */
export function PortraitTileReveal({
  rows = 4,
  cols = 4,
}: {
  rows?: number;
  cols?: number;
}) {
  const tiles = Array.from({ length: rows * cols });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 grid"
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
      }}
    >
      {tiles.map((_, index) => {
        const row = Math.floor(index / cols);
        const col = index % cols;
        const delay = (row + col) * 0.055 + 0.08;
        return (
          <motion.span
            key={index}
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.35, delay, ease: easeOutExpo }}
            className="bg-[#252F4B]"
          />
        );
      })}
    </div>
  );
}

/**
 * Editorial Blur-to-Sharp Text Reveal
 * Inspired by alpaycelik.dev's reveal-row keyframe.
 */
export function BlurReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={viewportOnce}
      transition={{ duration: 0.55, delay, ease: easeOutExpo }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
