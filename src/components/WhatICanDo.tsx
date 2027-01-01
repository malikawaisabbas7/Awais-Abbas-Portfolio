"use client";

import { motion } from "framer-motion";
import { Smartphone, Layers, Cpu, ArrowUpRight, Check } from "lucide-react";
import { easeOutExpo, viewportOnce } from "@/lib/motion";

const capabilities = [
  {
    id: "android-apps",
    number: "01",
    tag: "UI & Native Apps",
    title: "Native Android Development",
    stack: ["Kotlin", "Jetpack Compose", "XML Views", "Material 3"],
    icon: Smartphone,
    description: "Designing and building responsive, user-focused native Android applications using Kotlin, Jetpack Compose, XML Views, and Material Design 3.",
    bullets: ["Custom Compose Canvas graphics and animations", "XML Views, View Binding, RecyclerView and DiffUtil", "Dark-mode and adaptive screen layouts"],
    ctaHref: "#projects",
    ctaLabel: "Explore applications",
  },
  {
    id: "architecture-storage",
    number: "02",
    tag: "Architecture & Data",
    title: "Maintainable App Architecture",
    stack: ["MVVM", "Repository Pattern", "Hilt / Koin", "Room"],
    icon: Layers,
    description: "Structuring Android codebases with MVVM, Repository Pattern, Hilt or Koin dependency injection, and reliable offline-first local storage.",
    bullets: ["StateFlow, LiveData and Kotlin Coroutines", "Room, SQLite, DataStore and SharedPreferences", "Unit tests and Compose UI instrumentation"],
    ctaHref: "#skills",
    ctaLabel: "Explore technical skills",
  },
  {
    id: "platform-integrations",
    number: "03",
    tag: "Hardware, Media & Cloud",
    title: "Platform & Service Integration",
    stack: ["Bluetooth LE", "Media3", "Retrofit", "Firebase"],
    icon: Cpu,
    description: "Integrating Android platform capabilities including Bluetooth Low Energy scanning, background audio playback, REST APIs, and Firebase services.",
    bullets: ["BLE discovery, RSSI estimation and runtime permissions", "Media3 ExoPlayer, MediaSessionService and notifications", "Retrofit REST APIs, Firebase Auth, Firestore and FCM"],
    ctaHref: "#contact",
    ctaLabel: "Discuss a project",
  },
];

export default function WhatICanDo() {
  return (
    <section id="services" className="section-pad border-t border-[#46516B]/75 bg-[#252F4B]/35">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mb-12 max-w-3xl">
          <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-secondary">Engineering capabilities</span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.035em] text-foreground sm:text-4xl md:text-5xl">From interface to platform integration.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">A practical view of the Android features, architecture and platform capabilities I bring into application development.</p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {capabilities.map((cap, index) => {
            const Icon = cap.icon;
            return (
              <motion.article
                key={cap.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.42, delay: index * 0.06, ease: easeOutExpo }}
                className="surface-card surface-card-hover group flex h-full flex-col rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.16em] text-secondary">{cap.number} / {cap.tag}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-secondary"><Icon size={21} strokeWidth={1.8} /></span>
                </div>
                <h3 className="mt-7 font-display text-xl font-semibold leading-snug text-foreground">{cap.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{cap.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cap.stack.map((item) => <span key={item} className="rounded-md border border-[#46516B] bg-[#1E2640]/75 px-2.5 py-1 font-mono text-[10px] text-[#D5DAE5]">{item}</span>)}
                </div>
                <ul className="mt-6 space-y-3 border-t border-[#46516B]/75 pt-5">
                  {cap.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-xs leading-5 text-muted sm:text-sm">
                      <Check size={15} className="mt-0.5 shrink-0 text-secondary" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <a href={cap.ctaHref} className="mt-auto inline-flex w-fit items-center gap-2 pt-7 text-sm font-semibold text-secondary transition-colors hover:text-[#F6C98E]">
                  {cap.ctaLabel}<ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
