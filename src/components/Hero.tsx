"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Download,
  Mail,
  ArrowRight,
  MapPin,
  Terminal,
  GraduationCap,
  Maximize2,
  X,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";
import { siteConfig } from "@/data/content";
import { easeOutExpo, springSnappy } from "@/lib/motion";
import { PortraitTileReveal, TiltCard } from "./MotionPrimitives";

const previewApps = [
  {
    id: "spin",
    name: "SpinDecisionWheel",
    stack: "Compose · Canvas · Koin",
    screenshot: "/projects/spin-wheel/wheel-v2.png",
    alt: "SpinDecisionWheel Android app screen with orbital decision wheel",
  },
  {
    id: "ble",
    name: "Bluetooth Tracker",
    stack: "XML · BLE · Hilt · Room",
    screenshot: "/projects/bluetooth-tracker/home.png",
    alt: "Bluetooth Tracker Android app nearby device scanning screen",
  },
  {
    id: "music",
    name: "Local Music Player",
    stack: "Media3 · ExoPlayer · MediaStore",
    screenshot: "/projects/music-player/music-playing.jpeg",
    alt: "Local Music Player Android app now playing screen",
  },
];

const engineeringPillars = [
  { label: "UI Toolkit", value: "Compose & XML" },
  { label: "Architecture", value: "MVVM · Hilt · Koin" },
  { label: "Platform APIs", value: "BLE · Media3 · Room" },
];

const rippleCells = [
  { x: 144, y: 96, delay: "0s" },
  { x: 288, y: 144, delay: "1.2s" },
  { x: 96, y: 240, delay: "2.4s" },
  { x: 432, y: 96, delay: "0.8s" },
  { x: 768, y: 192, delay: "1.8s" },
  { x: 912, y: 96, delay: "3.1s" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedApp, setSelectedApp] = useState(0);
  const [portraitOpen, setPortraitOpen] = useState(false);
  const currentApp = previewApps[selectedApp];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const phoneParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const textFadeOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  useEffect(() => {
    if (!portraitOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPortraitOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [portraitOpen]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-20"
    >
      {/* Controlled dark-tech backdrop with cell-ripple ambient grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 subtle-grid opacity-40" />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-60"
      >
        {rippleCells.map((cell, i) => (
          <rect
            key={i}
            x={cell.x}
            y={cell.y}
            width="48"
            height="48"
            className="animate-cell-ripple fill-primary/30"
            style={{ animationDelay: cell.delay }}
          />
        ))}
      </svg>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: easeOutExpo }}
        className="pointer-events-none absolute -top-24 -left-24 -z-10 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(220,151,80,0.14),rgba(48,59,87,0.12)_52%,transparent_75%)] blur-2xl"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.2 }}
        className="pointer-events-none absolute top-20 right-0 -z-10 h-[300px] w-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(220,151,80,0.055),transparent_70%)] blur-2xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
        {/* Left Column: Conic-Border Profile Card, Blur-to-Sharp Headline, Pillars & CTAs */}
        <motion.div style={{ opacity: textFadeOpacity }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="relative mb-7 flex w-full max-w-none flex-col gap-3 overflow-hidden rounded-2xl border border-[#59647D] bg-[linear-gradient(135deg,rgba(48,59,87,0.96),rgba(37,47,75,0.94))] p-3.5 shadow-[0_24px_60px_-32px_rgba(0,0,0,0.8)] ring-1 ring-white/[0.04] backdrop-blur-sm sm:flex-row sm:items-center sm:p-3.5 before:absolute before:inset-x-5 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#F0B875]/80 before:to-transparent"
          >
            {/* Framed portrait with staggered tile reveal */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setPortraitOpen(true)}
              aria-label="Enlarge profile portrait of Awais Abbas"
              className="group relative h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-[#68738A] bg-[#1E2640] shadow-lg ring-1 ring-black/20 transition-colors hover:border-secondary/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary sm:h-28 sm:w-24"
            >
              <Image
                src="/profile.png"
                alt="Awais Abbas portrait"
                fill
                sizes="(max-width: 640px) 96px, 112px"
                priority
                className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
              <PortraitTileReveal rows={4} cols={4} />
              <span className="absolute right-1.5 bottom-1.5 z-20 flex h-6 w-6 items-center justify-center rounded-md bg-black/65 text-[#F3F4F8]/90 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Maximize2 size={11} />
              </span>
            </motion.button>

            <div className="min-w-0 flex-1 space-y-2">
              {siteConfig.showAvailability && (
                <div className="animate-shiny-badge inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-[11px] font-medium text-secondary">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
                  </span>
                  <span>{siteConfig.availabilityText}</span>
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-display text-xl font-bold text-foreground sm:text-2xl">
                    {siteConfig.name}
                  </p>
                  <span className="inline-flex items-center gap-1 rounded-md border border-primary/35 bg-primary/15 px-2 py-0.5 font-mono text-[11px] font-medium text-secondary">
                    <Terminal size={11} /> Kotlin
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-xs text-muted sm:text-[13px]">
                  Android Developer | Kotlin | Modern Android Development
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted/90">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} className="text-secondary" />
                  {siteConfig.location} · Open to Relocation
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap size={13} className="text-primary" />
                  BS Software Engineering
                </span>
              </div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, delay: 0.08, ease: easeOutExpo }}
            className="max-w-[19ch] text-4xl font-bold leading-[1.08] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-[3.55rem]"
          >
            Building Android experiences{" "}
            <span className="gradient-text">that matter.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14, filter: "blur(3px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.52, delay: 0.14, ease: easeOutExpo }}
            className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg sm:leading-8"
          >
            Software Engineering graduate and Android Developer building
            practical native applications with Kotlin, Jetpack Compose, and
            maintainable architecture—from interface design to platform integrations.
          </motion.p>

          {/* Structured Android Engineering Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: easeOutExpo }}
            className="mt-7 grid max-w-none grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {engineeringPillars.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.22 + i * 0.06,
                  ease: easeOutExpo,
                }}
                whileHover={{ y: -3 }}
                className="rounded-xl border border-[#46516B]/80 bg-[linear-gradient(145deg,rgba(48,59,87,0.78),rgba(37,47,75,0.88))] px-4 py-3 transition-colors hover:border-primary/45"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-secondary">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-foreground sm:text-sm">
                  {item.value}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Primary & Social Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: easeOutExpo }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="animate-shiny-badge inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-[#1E2640] shadow-lg shadow-primary/25 transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              View My Projects
              <ArrowRight size={16} />
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[#46516B] bg-[#252F4B] px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-[#46516B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Mail size={16} />
              Let&apos;s Work Together
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={siteConfig.cvPath}
              download={siteConfig.cvDownloadName}
              className="inline-flex items-center gap-2 rounded-lg border border-[#46516B] bg-[#252F4B] px-4 py-3 text-sm font-medium text-muted transition-colors hover:border-[#DC9750]/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Download size={16} />
              <span>CV</span>
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Awais Abbas on GitHub"
              className="inline-flex items-center gap-2 rounded-lg border border-[#46516B] bg-[#252F4B] px-4 py-3 text-sm font-medium text-muted transition-colors hover:border-[#DC9750]/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <FaGithub size={16} />
              <span>GitHub</span>
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Awais Abbas on LinkedIn"
              className="inline-flex items-center gap-2 rounded-lg border border-[#46516B] bg-[#252F4B] px-4 py-3 text-sm font-medium text-muted transition-colors hover:border-[#DC9750]/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <FaLinkedin size={16} />
              <span>LinkedIn</span>
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.34 }}
            className="mt-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-secondary transition-colors hover:text-foreground"
            >
              Explore Android apps & source code
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: 3D Pointer-Tilted + Scroll-Parallax Android Smartphone Mockup */}
        <motion.div
          style={{ y: phoneParallaxY }}
          initial={{ opacity: 0, y: 22, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.14, ease: easeOutExpo }}
          className="relative flex flex-col items-center lg:translate-y-3"
        >
          <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-[radial-gradient(ellipse_at_48%_42%,rgba(220,151,80,0.17),rgba(66,83,119,0.16)_42%,transparent_74%)] blur-2xl" />

          <TiltCard maxTilt={6} className="rounded-[2.25rem]">
            <div className="relative rounded-[2.25rem] border border-[#64708A] bg-[linear-gradient(145deg,#35415F,#202A45_58%,#171F35)] p-2.5 shadow-[0_32px_80px_-34px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.05]">
              <div className="mx-auto mb-2 flex w-20 items-center justify-center gap-1.5">
                <span className="h-1 w-10 rounded-full bg-[#46516B]/60" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#46516B]/70" />
              </div>

              <div className="relative aspect-[9/19.5] w-[226px] overflow-hidden rounded-[1.65rem] border border-[#59647D] bg-[#11182B] shadow-inner sm:w-[248px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentApp.screenshot}
                    initial={{ opacity: 0, scale: 0.97, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -8 }}
                    transition={{ duration: 0.24, ease: easeOutExpo }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={currentApp.screenshot}
                      alt={currentApp.alt}
                      fill
                      priority
                      sizes="(max-width: 640px) 215px, 232px"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-2.5 flex items-center justify-between px-2">
                <div className="min-w-0">
                  <p className="truncate font-display text-xs font-semibold text-foreground">
                    {currentApp.name}
                  </p>
                  <p className="truncate font-mono text-[11px] text-secondary">
                    {currentApp.stack}
                  </p>
                </div>
                <span className="rounded bg-[#46516B]/45 px-2 py-0.5 font-mono text-[10px] text-muted">
                  Android
                </span>
              </div>
            </div>
          </TiltCard>

          {/* Animated App Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Preview featured Android apps"
            className="mt-3.5 flex flex-wrap justify-center gap-1 rounded-xl border border-[#46516B] bg-[#252F4B] p-1"
          >
            {previewApps.map((app, index) => {
              const active = selectedApp === index;
              return (
                <button
                  key={app.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedApp(index)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    active ? "text-[#1E2640]" : "text-muted hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-app-tab"
                      transition={springSnappy}
                      className="absolute inset-0 -z-0 rounded-lg bg-primary"
                    />
                  )}
                  <span className="relative z-10">{app.name}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Portrait Lightbox Modal */}
      <AnimatePresence>
        {portraitOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Awais Abbas Portrait"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPortraitOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.22, ease: easeOutExpo }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-[#46516B] bg-[#252F4B] p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPortraitOpen(false)}
                aria-label="Close portrait preview"
                className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-[#46516B] bg-[#252F4B]/95 text-foreground hover:border-[#DC9750]/40"
              >
                <X size={16} />
              </button>
              <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-xl bg-[#F3F4F8]">
                <Image
                  src="/profile.png"
                  alt="Awais Abbas"
                  fill
                  sizes="384px"
                  className="object-cover object-top"
                />
              </div>
              <div className="px-2 pt-3 pb-1 text-center">
                <p className="font-display text-base font-bold text-foreground">
                  {siteConfig.name}
                </p>
                <p className="font-mono text-xs text-secondary">
                  {siteConfig.designation}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
