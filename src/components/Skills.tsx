"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Layers,
  Cpu,
  Database,
  Cloud,
  Box,
  Wrench,
} from "lucide-react";
import { skillCategories, learningSkills, type SkillCategory } from "@/data/content";
import SectionHeading from "./SectionHeading";
import { TiltCard } from "./MotionPrimitives";
import {
  easeOutExpo,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "@/lib/motion";

const iconMap: Record<SkillCategory["iconName"], typeof Code2> = {
  code: Code2,
  smartphone: Smartphone,
  layers: Layers,
  cpu: Cpu,
  database: Database,
  cloud: Cloud,
  box: Box,
  wrench: Wrench,
};

const archFlowNodes = [
  { layer: "UI Layer", detail: "Compose · XML · View Binding" },
  { layer: "ViewModel", detail: "StateFlow · Coroutines" },
  { layer: "Repository", detail: "Hilt / Koin · Domain" },
  { layer: "Data & Platform", detail: "Room · Retrofit · BLE · Media3" },
];

export default function Skills() {
  return (
    <section id="skills" className="section-pad border-t border-[#D8C9AE]">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mb-10 flex flex-col items-start">
          <div className="mb-2">
            <span className="skills-bounce-text font-display text-3xl font-extrabold uppercase tracking-wider text-transparent bg-gradient-to-r from-[#1688FF] to-[#65B7FF] bg-clip-text sm:text-4xl">
              Skills
            </span>
          </div>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Android Stack & Engineering Toolkit"
            subtitle="Technologies, architecture patterns, and Android platform APIs I have used in real applications and internship assignments."
          />
        </div>

        {/* Animated MVVM Architecture Data-Flow Strip (inspired by flow-loop SVG paths) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.45, ease: easeOutExpo }}
          className="mb-8 rounded-2xl border border-[#D8C9AE] bg-[#E5D3AF]/80 p-5"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-secondary">
              Android Application Architecture
            </span>
            <span className="hidden font-mono text-[11px] text-muted sm:inline">
              Illustrative layered structure
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
            {archFlowNodes.map((node, i) => (
              <div key={node.layer} className="contents">
                <motion.div
                  whileHover={{ y: -2 }}
                  className="rounded-xl border border-[#D8C9AE] bg-[#080B12] px-4 py-3 transition-colors hover:border-primary/45"
                >
                  <p className="font-display text-xs font-bold text-foreground sm:text-sm">
                    {node.layer}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">
                    {node.detail}
                  </p>
                </motion.div>

                {i < archFlowNodes.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden items-center justify-center md:flex"
                  >
                    <svg width="42" height="14" viewBox="0 0 42 14" fill="none">
                      <line
                        x1="2"
                        y1="7"
                        x2="34"
                        y2="7"
                        stroke="rgba(139, 92, 246, 0.25)"
                        strokeWidth="2"
                      />
                      <line
                        x1="2"
                        y1="7"
                        x2="34"
                        y2="7"
                        stroke="#65B7FF"
                        strokeWidth="2"
                        strokeLinecap="round"
                        className="animate-flow-loop"
                      />
                      <path
                        d="M32 3L38 7L32 11"
                        stroke="#65B7FF"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((category) => {
            const Icon = iconMap[category.iconName];
            return (
              <motion.div key={category.id} variants={staggerItem}>
                <TiltCard maxTilt={4} className="rounded-2xl">
                  <div className="surface-card surface-card-hover group flex h-full flex-col rounded-2xl p-5">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary transition-all duration-200 group-hover:scale-110 group-hover:border-secondary/40 group-hover:text-secondary">
                        <Icon size={18} />
                      </div>
                      <h3 className="text-sm font-semibold text-foreground sm:text-base">
                        {category.title}
                      </h3>
                    </div>

                    <ul className="relative z-20 flex flex-wrap gap-1.5">
                      {category.skills.map((skill, sIdx) => (
                        <motion.li
                          key={skill}
                          initial={{ opacity: 0, scale: 0.92 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={viewportOnce}
                          transition={{
                            duration: 0.28,
                            delay: Math.min(sIdx * 0.035, 0.28),
                            ease: easeOutExpo,
                          }}
                          whileHover={{ y: -2 }}
                          className="rounded-md border border-[#D8C9AE] bg-[#080B12] px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-secondary/45 hover:text-foreground"
                        >
                          {skill}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Currently Strengthening */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.4, ease: easeOutExpo }}
          className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D8C9AE] bg-[#E5D3AF]/65 px-5 py-4"
        >
          <span className="font-mono text-xs uppercase tracking-wider text-secondary">
            Currently Strengthening
          </span>
          <div className="flex flex-wrap gap-2">
            {learningSkills.map((item) => (
              <span
                key={item}
                className="rounded-md border border-secondary/25 bg-secondary/10 px-2.5 py-1 font-mono text-xs text-secondary"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
