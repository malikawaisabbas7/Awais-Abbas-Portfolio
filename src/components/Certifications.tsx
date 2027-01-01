"use client";

import { useRef, useState } from "react";
import { Award, BadgeCheck, ExternalLink, FileText, Sparkles } from "lucide-react";
import { certifications, type CertificationItem } from "@/data/content";
import SectionHeading from "./SectionHeading";

const cardThemes = [
  "holo-charizard",
  "holo-pika",
  "holo-eevee",
  "holo-mewtwo",
] as const;

function HoloCertificateCard({
  cert,
  themeClass,
}: {
  cert: CertificationItem;
  themeClass: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  const handleMove = (clientX: number, clientY: number) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const l = clientX - rect.left;
    const t = clientY - rect.top;
    const w = rect.width || 1;
    const h = rect.height || 1;

    const px = Math.abs(Math.floor((100 / w) * l) - 100);
    const py = Math.abs(Math.floor((100 / h) * t) - 100);
    const pa = 50 - px + (50 - py);

    const lp = 50 + (px - 50) / 1.5;
    const tp = 50 + (py - 50) / 1.5;
    const pxSpark = 50 + (px - 50) / 7;
    const pySpark = 50 + (py - 50) / 7;
    const pOpc = Math.min(100, 20 + Math.abs(pa) * 1.5) / 100;

    const ty = ((tp - 50) / 2) * -1;
    const tx = ((lp - 50) / 1.5) * 0.5;

    el.style.setProperty("--lp", `${lp}%`);
    el.style.setProperty("--tp", `${tp}%`);
    el.style.setProperty("--px-spark", `${pxSpark}%`);
    el.style.setProperty("--py-spark", `${pySpark}%`);
    el.style.setProperty("--p-opc", `${pOpc}`);
    el.style.transform = `rotateX(${ty}deg) rotateY(${tx}deg)`;

    setIsActive(true);
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "rotateX(0deg) rotateY(0deg)";
    setIsActive(false);
  };

  return (
    <div className="holo-card-stage flex justify-center">
      <div
        ref={cardRef}
        onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
        onMouseLeave={handleLeave}
        className={`holo-card ${themeClass} ${
          isActive ? "holo-active" : ""
        } flex aspect-[5/7] w-full max-w-[270px] flex-col justify-between p-5`}
      >
        {/* Top Holo Card Header */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/45 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#29231C]/90 backdrop-blur-sm">
            <BadgeCheck size={11} className="text-secondary" />
            Verified
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#29231C]/75">
            <Sparkles size={11} />
            {cert.date ?? "2026"}
          </span>
        </div>

        {/* Center Crest & Credential Title */}
        <div className="relative z-10 my-auto flex flex-col items-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-[#D8C9AE] text-[#29231C] shadow-lg backdrop-blur-md">
            <Award size={30} />
          </div>

          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-secondary">
            {cert.issuer}
          </p>

          <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#29231C]">
            {cert.title}
          </h3>

          {cert.credentialId && (
            <p className="mt-2 rounded border border-[#D8C9AE] bg-black/40 px-2.5 py-0.5 font-mono text-[10px] text-[#29231C]/80">
              ID: {cert.credentialId}
            </p>
          )}

          {cert.note && (
            <p className="mt-2 text-[11px] leading-relaxed text-[#29231C]/70">
              {cert.note}
            </p>
          )}
        </div>

        {/* Bottom Action Strip */}
        <div className="relative z-20 flex flex-col gap-2 border-t border-[#D8C9AE] pt-3">
          {cert.credentialUrl && (
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-secondary/45 bg-secondary/20 px-3 py-1.5 text-xs font-semibold text-[#29231C] transition-colors hover:bg-secondary/35"
            >
              Verify Credential <ExternalLink size={12} />
            </a>
          )}
          {cert.certificatePdf && (
            <a
              href={cert.certificatePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-black/45 px-3 py-1.5 text-xs font-medium text-[#29231C]/90 transition-colors hover:border-white/45 hover:bg-black/65"
            >
              <FileText size={12} /> View Certificate PDF
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Certifications() {
  if (certifications.length === 0) return null;

  return (
    <section
      id="certifications"
      className="section-pad border-t border-[#D8C9AE] bg-[#E5D3AF]/30"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Certificates"
          title="Verified Holographic Credentials"
          subtitle="Hover over any certificate card to activate interactive 3D holographic tilt, specular foil, and sparkle shimmer."
          align="center"
        />

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, idx) => (
            <HoloCertificateCard
              key={`${cert.title}-${cert.issuer}`}
              cert={cert}
              themeClass={cardThemes[idx % cardThemes.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
