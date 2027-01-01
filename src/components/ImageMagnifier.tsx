"use client";

import { useState } from "react";
import { Search } from "lucide-react";

interface ImageMagnifierProps {
  src: string;
  alt: string;
  zoom?: number;
  lensSize?: number;
  children: React.ReactNode;
}

export default function ImageMagnifier({
  src,
  zoom = 2.2,
  lensSize = 128,
  children,
}: ImageMagnifierProps) {
  const [showLens, setShowLens] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0, width: 1, height: 1 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      width: rect.width,
      height: rect.height,
    });
  };

  const bgPosX = `${(coords.x / coords.width) * 100}%`;
  const bgPosY = `${(coords.y / coords.height) * 100}%`;

  return (
    <div
      onMouseEnter={() => setShowLens(true)}
      onMouseLeave={() => setShowLens(false)}
      onMouseMove={handleMouseMove}
      className="group/mag relative h-full w-full cursor-zoom-in overflow-hidden"
    >
      {children}

      {/* Subtle Magnify Hint Pill */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 bottom-2 z-20 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/70 px-2 py-0.5 font-mono text-[10px] text-white/85 backdrop-blur-sm transition-opacity duration-200 group-hover/mag:opacity-0"
      >
        <Search size={10} className="text-secondary" />
        Zoom
      </span>

      {/* Optical Magnifier Lens */}
      {showLens && (
        <div
          aria-hidden="true"
          style={{
            width: lensSize,
            height: lensSize,
            left: coords.x - lensSize / 2,
            top: coords.y - lensSize / 2,
            backgroundImage: `url("${src}")`,
            backgroundRepeat: "no-repeat",
            backgroundSize: `${coords.width * zoom}px ${coords.height * zoom}px`,
            backgroundPosition: `${bgPosX} ${bgPosY}`,
          }}
          className="pointer-events-none absolute z-30 hidden rounded-full border-2 border-secondary/90 bg-[#F3F6FC] shadow-[0_0_24px_rgba(174,196,212,0.45),inset_0_0_14px_rgba(255,255,255,0.2)] sm:block"
        />
      )}
    </div>
  );
}
