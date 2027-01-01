"use client";

import { motion } from "framer-motion";
import { Smartphone, Layers, Cpu, ArrowRight, CheckCircle2 } from "lucide-react";
import { easeOutExpo, viewportOnce } from "@/lib/motion";

const capabilities = [
  {
    id: "android-apps",
    tag: "01 · UI & Native Apps",
    title: "Native Android Development",
    flashLabel: "Kotlin · Compose · XML",
    icon: Smartphone,
    description:
      "Designing and building responsive, user-focused native Android applications using Kotlin, Jetpack Compose, XML Views, and Material Design 3.",
    bullets: [
      "Custom Compose Canvas graphics & smooth animations",
      "XML Views, View Binding, RecyclerView & DiffUtil",
      "Dark-mode & adaptive screen layouts",
    ],
    ctaHref: "#projects",
    ctaLabel: "View Work",
  },
  {
    id: "architecture-storage",
    tag: "02 · Architecture & Data",
    title: "Clean Architecture & Storage",
    flashLabel: "MVVM · Hilt · Room",
    icon: Layers,
    description:
      "Structuring Android codebases with MVVM, Repository Pattern, Hilt or Koin dependency injection, and reliable offline-first local storage.",
    bullets: [
      "MVVM with StateFlow, LiveData & Kotlin Coroutines",
      "Room Database, SQLite, DataStore & SharedPreferences",
      "Unit tests & Compose UI instrumentation testing",
    ],
    ctaHref: "#skills",
    ctaLabel: "View Work",
  },
  {
    id: "platform-integrations",
    tag: "03 · Hardware, Media & Cloud",
    title: "BLE, Media3 & Cloud APIs",
    flashLabel: "BLE · Media3 · Firebase",
    icon: Cpu,
    description:
      "Integrating Android platform capabilities including Bluetooth Low Energy scanning, background audio playback, REST APIs, and Firebase services.",
    bullets: [
      "BLE discovery, RSSI estimation & runtime permissions",
      "Media3 ExoPlayer, MediaSessionService & notification controls",
      "Retrofit REST APIs, Firebase Auth, Firestore & FCM",
    ],
    ctaHref: "#contact",
    ctaLabel: "View Work",
  },
];

export default function WhatICanDo() {
  return (
    <section
      id="services"
      className="section-pad border-t border-[#46516B] bg-[#252F4B]/70"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        {/* Reference-inspired Services Typewriter Stroke-Fill Heading */}
        <div className="mb-14 flex flex-col items-center text-center">
          <span className="mb-3 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">
            Services &amp; Capabilities
          </span>

          <h2
            data-text="WHAT I CAN DO"
            className="services-stroke-text font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl"
          >
            WHAT I CAN DO
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            From custom Jetpack Compose interfaces to BLE hardware scanning and
            background Media3 services—hover any card for 3D flashback pop-out.
          </p>
        </div>

        {/* Alternating Reference-Exact Dotted-Split 3D Flashback Rows */}
        <div className="space-y-14 md:space-y-0">
          {capabilities.map((cap, index) => {
            const isEven = index % 2 === 1;
            const Icon = cap.icon;

            return (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.5, ease: easeOutExpo }}
                className="ref-item-row grid grid-cols-1 items-center gap-8 py-6 md:grid-cols-2 md:gap-0 md:py-10"
              >
                {/* Text Column */}
                <div
                  className={`flex flex-col justify-center md:px-10 ${
                    isEven
                      ? "md:order-2 md:items-start md:text-left"
                      : "md:items-end md:text-right"
                  }`}
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-secondary">
                    {cap.tag}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                    {cap.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                    {cap.description}
                  </p>

                  <ul
                    className={`mt-4 space-y-2 ${
                      isEven ? "" : "md:flex md:flex-col md:items-end"
                    }`}
                  >
                    {cap.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className={`flex items-start gap-2 text-xs text-muted sm:text-sm ${
                          isEven ? "" : "md:flex-row-reverse"
                        }`}
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-primary"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={cap.ctaHref}
                    className="group mt-6 inline-flex w-fit items-center gap-2 rounded-lg border border-primary/40 bg-primary/15 px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-secondary/60 hover:bg-primary/25 sm:text-sm"
                  >
                    {cap.ctaLabel}
                    <ArrowRight
                      size={14}
                      className="text-secondary transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </a>
                </div>

                {/* 3D Flashback Pop-Out Card Column with Dotted Center Divider */}
                <div
                  className={`ref-item-stage flex justify-center md:px-10 ${
                    isEven
                      ? "md:order-1 md:border-r-4 md:border-dotted md:border-primary/40"
                      : "md:border-l-4 md:border-dotted md:border-primary/40"
                  }`}
                >
                  <div className="ref-item-card">
                    <div className="ref-item-corner ref-item-corner-tl" />
                    <div className="ref-item-corner ref-item-corner-br" />

                    <div className="ref-item-picture bg-gradient-to-br from-[#252F4B] via-[#252F4B] to-[#252F4B] p-6">
                      <div className="relative z-10 flex w-full items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/45 bg-primary/15 text-secondary">
                          <Icon size={24} />
                        </div>
                        <span className="rounded-full border border-secondary/35 bg-secondary/10 px-3 py-1 font-mono text-[11px] font-medium text-secondary">
                          {cap.flashLabel}
                        </span>
                      </div>

                      <div className="relative z-10 my-auto text-center">
                        <h4 className="font-display text-xl font-bold text-foreground">
                          {cap.title}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-muted">
                          {cap.bullets[0]}
                        </p>
                      </div>

                      <div className="relative z-10 flex w-full items-center justify-between border-t border-[#46516B] pt-3 font-mono text-[11px] text-muted">
                        <span>Android Native</span>
                        <span className="text-secondary">{cap.tag.split("·")[0].trim()}</span>
                      </div>

                      {/* Subtle Ambient Flash Glow Revealed on Hover (keeps text 100% readable) */}
                      <div className="ref-item-flash" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
