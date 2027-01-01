"use client";

import { motion } from "framer-motion";
import { GraduationCap, Smartphone, Briefcase, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { siteConfig, education } from "@/data/content";
import SectionHeading from "./SectionHeading";
import {
  easeOutExpo,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "@/lib/motion";

const highlights = [
  {
    icon: GraduationCap,
    title: "Education",
    description: `${education.degree}, ${education.institution} (${education.period}) · CGPA: ${education.cgpa}.`,
  },
  {
    icon: Smartphone,
    title: "Android Specialization",
    description:
      "Native Android development with Kotlin, Android SDK, Jetpack Compose, XML Views, and Material Design 3.",
  },
  {
    icon: Briefcase,
    title: "Internship Background",
    description:
      "Previous Android Developer Intern at MindByte Studios (07 Sep 2026 – 07 Dec 2026) and CodeAlpha virtual internship.",
  },
  {
    icon: Sparkles,
    title: "Current Availability",
    description: siteConfig.availabilityText,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="section-pad relative border-t border-[#46516B]/80 bg-[linear-gradient(180deg,rgba(37,47,75,0.42),rgba(30,38,64,0.12))]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Practical Android Engineering, Built From the Ground Up"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="surface-card surface-card-hover relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8"
          >
            <div className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            <div className="space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p className="text-foreground/95">
                I&apos;m Awais Abbas, an Android Developer focused on building
                modern, reliable, and user-friendly mobile applications using
                Kotlin and Android technologies.
              </p>
              <p>
                I enjoy transforming ideas into functional applications,
                implementing modern Android architecture, integrating APIs, and
                improving application performance and user experience.
              </p>
              <p>
                My development approach focuses on clean code, maintainable
                architecture, and solving real-world problems through technology.
                I have completed Android development internships with MindByte
                Studios and CodeAlpha, alongside independently building portfolio applications.
              </p>
              <div className="rounded-xl border border-primary/25 bg-primary/5 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-secondary">
                  AI-assisted engineering workflow
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  I use tools such as Claude Code, Antigravity, and ChatGPT Codex
                  to support planning and implementation. I review generated
                  changes, investigate issues, and validate the result through
                  builds and testing rather than relying on unverified output.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#46516B] pt-5">
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#46516B] bg-[#252F4B] px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-secondary sm:text-sm"
              >
                <FaGithub size={15} />
                GitHub
              </a>
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#46516B] bg-[#252F4B] px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-secondary sm:text-sm"
              >
                <FaLinkedin size={15} />
                LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {highlights.map((item) => (
              <motion.div
                key={item.title}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                className="surface-card surface-card-hover group rounded-2xl p-5"
              >
                <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-secondary transition-transform duration-200 group-hover:scale-110">
                  <item.icon size={19} />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
