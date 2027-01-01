"use client";

import { ExternalLink } from "lucide-react";
import { skillsCatalog, type SkillDetail } from "@/data/skillsDetail";
import SkillIcon, { getCategoryAccent } from "./SkillIcon";

function MarqueeSkillChip({ skill }: { skill: SkillDetail }) {
  return (
    <a
      href={`/skills/${skill.slug}`}
      target="_blank"
      rel="noopener noreferrer"
      title={`${skill.name} (${skill.category}) — Click to open skill breakdown`}
      className="group/chip relative flex shrink-0 items-center gap-2.5 rounded-full border border-[#46516B] bg-[#252F4B] px-4 py-2 text-muted transition-all duration-200 hover:-translate-y-1.5 hover:scale-105 hover:border-secondary/60 hover:bg-[#46516B] hover:text-foreground hover:shadow-[0_12px_28px_-10px_rgba(220,151,80,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
    >
      {/* Floating Category Pill revealed on hover */}
      <span
        className={`pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold opacity-0 shadow-lg transition-all duration-200 group-hover/chip:translate-y-0 group-hover/chip:opacity-100 ${getCategoryAccent(
          skill.category
        )}`}
      >
        {skill.category}
      </span>

      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#46516B]/45 text-secondary transition-transform duration-200 group-hover/chip:scale-110">
        <SkillIcon iconKey={skill.iconKey} size={14} />
      </span>

      <span className="whitespace-nowrap font-mono text-xs font-medium tracking-wide">
        {skill.name}
      </span>

      <ExternalLink
        size={11}
        className="opacity-0 transition-opacity duration-200 group-hover/chip:opacity-80"
      />
    </a>
  );
}

export default function TechMarquee() {
  const row1 = skillsCatalog.filter((s) => s.row === 1);
  const row2 = skillsCatalog.filter((s) => s.row === 2);
  const row3 = skillsCatalog.filter((s) => s.row === 3);

  return (
    <section
      aria-label="Interactive Android Technology Rotation"
      className="relative overflow-hidden border-y border-[#46516B] bg-[#252F4B]/85 py-8"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#252F4B] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#252F4B] to-transparent sm:w-28" />

      <div className="mx-auto mb-4 flex max-w-6xl items-center justify-between px-5 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            In Daily Rotation · Hover to see category · Click to open skill guide
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-5 pt-4">
        {/* Line 1: Left -> Right */}
        <div className="marquee-row overflow-visible py-1">
          <div className="animate-marquee-ltr flex items-center gap-4">
            {[...row1, ...row1].map((skill, idx) => (
              <MarqueeSkillChip key={`r1-${skill.slug}-${idx}`} skill={skill} />
            ))}
          </div>
        </div>

        {/* Line 2 (Center): Right -> Left */}
        <div className="marquee-row overflow-visible py-1">
          <div className="animate-marquee-rtl flex items-center gap-4">
            {[...row2, ...row2].map((skill, idx) => (
              <MarqueeSkillChip key={`r2-${skill.slug}-${idx}`} skill={skill} />
            ))}
          </div>
        </div>

        {/* Line 3: Left -> Right */}
        <div className="marquee-row overflow-visible py-1">
          <div className="animate-marquee-ltr-slow flex items-center gap-4">
            {[...row3, ...row3].map((skill, idx) => (
              <MarqueeSkillChip key={`r3-${skill.slug}-${idx}`} skill={skill} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
