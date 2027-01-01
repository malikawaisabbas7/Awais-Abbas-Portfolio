"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Layers,
  Database,
  Cloud,
  Box,
  Wrench,
} from "lucide-react";
import { skillCategories, learningSkills, type SkillCategory } from "@/data/content";
import SectionHeading from "./SectionHeading";
import { easeOutExpo, staggerContainer, staggerItem, viewportOnce } from "@/lib/motion";

const iconMap: Record<SkillCategory["iconName"], typeof Code2> = {
  code: Code2,
  smartphone: Smartphone,
  layers: Layers,
  cpu: Code2,
  database: Database,
  cloud: Cloud,
  box: Box,
  wrench: Wrench,
};

const archFlowNodes = [
  { layer: "Presentation", detail: "Jetpack Compose · XML · View Binding" },
  { layer: "State & Logic", detail: "ViewModel · StateFlow · Coroutines" },
  { layer: "Domain", detail: "Use cases · Repository Pattern" },
  { layer: "Data & Platform", detail: "Room · Retrofit · BLE · Media3" },
];

export default function Skills() {
  return (
    <section id="skills" className="section-pad border-t border-[#46516B]/75">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Technical Expertise"
          title="The Android Stack I Build With"
          subtitle="A practical toolkit spanning native UI, application architecture, persistence, networking and Android platform integrations."
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.45, ease: easeOutExpo }}
          className="mb-8 overflow-hidden rounded-2xl border border-[#46516B]/80 bg-[#252F4B]/75"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#46516B]/70 px-5 py-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-secondary">Engineering workflow</p>
              <h3 className="mt-1 text-base font-semibold text-foreground">How an Android feature is structured</h3>
            </div>
            <span className="rounded-full border border-[#46516B] bg-[#1E2640] px-3 py-1 font-mono text-[10px] text-muted">MVVM · Repository</span>
          </div>
          <div className="grid gap-px bg-[#46516B]/65 sm:grid-cols-2 xl:grid-cols-4">
            {archFlowNodes.map((node, index) => (
              <div key={node.layer} className="relative bg-[#252F4B] px-5 py-5">
                <span className="font-mono text-[10px] tracking-widest text-secondary">0{index + 1}</span>
                <h4 className="mt-2 font-display text-sm font-semibold text-foreground">{node.layer}</h4>
                <p className="mt-1.5 text-xs leading-5 text-muted">{node.detail}</p>
                {index < archFlowNodes.length - 1 && (
                  <span aria-hidden="true" className="absolute right-3 top-1/2 hidden -translate-y-1/2 text-secondary/70 xl:block">→</span>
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
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.iconName];
            return (
              <motion.article
                key={category.id}
                variants={staggerItem}
                className={`surface-card surface-card-hover group rounded-2xl p-5 sm:p-6 ${category.id === "android-ui" ? "xl:col-span-2" : ""}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-secondary">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-secondary">Skill group 0{index + 1}</p>
                      <h3 className="mt-1 font-display text-base font-semibold text-foreground">{category.title}</h3>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-muted">{String(category.skills.length).padStart(2, "0")}</span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="rounded-lg border border-[#46516B]/90 bg-[#1E2640]/75 px-3 py-1.5 text-xs font-medium text-[#D5DAE5] transition-colors hover:border-primary/50 hover:text-foreground">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>

        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-primary/25 bg-[linear-gradient(110deg,rgba(220,151,80,0.09),rgba(37,47,75,0.7)_42%)] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-secondary">Currently strengthening</p>
            <p className="mt-1 text-sm text-foreground">Continuously improving engineering depth and delivery quality.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {learningSkills.map((item) => (
              <span key={item} className="rounded-lg border border-[#46516B] bg-[#1E2640]/80 px-3 py-1.5 text-xs text-[#D5DAE5]">{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
